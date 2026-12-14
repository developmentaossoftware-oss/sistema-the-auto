# Organiza · Teresina

Agenda, documentos e financeiro do **Teresina Esporte Clube**, para usar no celular.
É a versão independente do Claude e roda no seu próprio servidor.

- **Agenda**: tarefas com etiqueta, aviso e repetição semanal ou mensal.
- **Documentos**: estatuto, atas, contratos e certidões, com aviso 30 dias antes de vencer. Guarda só a imagem, sem OCR.
- **Financeiro**: importa **extratos OFX** (não aceita CSV) e não duplica lançamentos. Tem categorias, regras automáticas, saldo por conta, painel do mês e gráfico de 12 meses.
- **Acesso por nome + PIN** (de 4 a 6 números). Depois de 5 PINs errados, o nome fica bloqueado por 15 minutos.
- Idiomas: português (BR e PT), inglês e espanhol.

---

## 1. Requisitos da VM

O sistema é leve: um processo Node.js e um banco SQLite em arquivo. Ele não precisa de MySQL, Redis nem de outro serviço.

| Recurso | Mínimo | Recomendado |
|---|---|---|
| vCPU | 1 | 2 |
| RAM | 1 GB | 2 GB |
| Disco (storage) | 10 GB | 20 GB SSD |
| Sistema operacional | Ubuntu Server 22.04 LTS | Ubuntu Server 24.04 LTS |
| Rede | IP fixo ou DNS apontando para a VM | Domínio próprio com HTTPS |

**Como esses números foram calculados**

- **Memória:** o container usa de 60 a 120 MB em uso normal. Com o sistema operacional, o Docker e o Nginx, 1 GB é suficiente. Com 2 GB sobra folga para atualizações e backups.
- **CPU:** o trabalho mais pesado é ler o OFX e montar o painel, e isso acontece no celular de quem usa. O servidor só grava e entrega os dados. 1 vCPU atende um clube com dezenas de usuários.
- **Disco:**

  | Item | Espaço |
  |---|---|
  | Imagem Docker (Node Alpine + app) | ~180 MB |
  | Cada lançamento bancário | ~200 bytes (10 mil lançamentos ≈ 2 MB) |
  | Cada documento (foto reduzida) | até ~200 KB (1.000 documentos ≈ 200 MB) |
  | Backups diários guardados por 30 dias | até 30 vezes o tamanho do banco |

  Com 20 GB o clube tem espaço para muitos anos de uso, já contando os backups.

**Portas**

| Porta | Uso |
|---|---|
| 22 | SSH (administração) |
| 80 e 443 | Nginx (HTTP e HTTPS) |
| 3000 | Só para acesso interno (Nginx → container). Não abra essa porta para a internet. |

---

## 2. Instalação passo a passo (Ubuntu + Docker)

Os comandos abaixo são executados na VM, com um usuário que tenha `sudo`.

### 2.1 Atualizar o sistema e instalar o Docker

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y ca-certificates curl unzip sqlite3
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER
```

Saia e entre de novo no SSH para o grupo `docker` valer. Depois confira:

```bash
docker --version
docker compose version
```

### 2.2 Copiar o sistema para a VM

**Opção A, pelo GitHub:**

```bash
sudo mkdir -p /opt/organiza && sudo chown $USER:$USER /opt/organiza
git clone https://github.com/developmentaossoftware-oss/sistema-the-auto.git /opt/organiza
```

**Opção B, pelo arquivo zip:** no seu computador, envie o arquivo para a VM:

```bash
scp organiza-teresina.zip usuario@IP-DA-VM:/tmp/
```

Na VM, descompacte:

```bash
sudo mkdir -p /opt/organiza && sudo chown $USER:$USER /opt/organiza
unzip /tmp/organiza-teresina.zip -d /tmp/org && cp -r /tmp/org/sistema-the-auto/. /opt/organiza/
```

### 2.3 Subir o container

```bash
cd /opt/organiza
mkdir -p data && sudo chown 1000:1000 data     # o container roda como usuário "node" (uid 1000)
docker compose up -d --build
```

Confira se subiu:

```bash
docker compose ps                     # STATUS deve mostrar "healthy" depois de ~30 s
curl -s http://127.0.0.1:3000/api/state
# resposta esperada na primeira vez: {"setup":true,"me":null,"esp":null}
```

O `docker-compose.yml` publica a porta em todas as interfaces. Como o Nginx vai ficar na frente, restrinja a porta à própria VM trocando a linha de `ports` por:

```yaml
    ports:
      - "127.0.0.1:3000:3000"
```

Depois aplique a mudança com `docker compose up -d`.

### 2.4 Nginx com HTTPS (Let's Encrypt)

Antes deste passo, crie no seu DNS um registro **A** apontando o domínio (por exemplo `organiza.seudominio.com.br`) para o IP público da VM.

```bash
sudo apt install -y nginx certbot python3-certbot-nginx
sudo nano /etc/nginx/sites-available/organiza
```

Conteúdo do arquivo:

```nginx
server {
  listen 80;
  server_name organiza.seudominio.com.br;

  client_max_body_size 10m;          # backup com fotos de documentos

  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $remote_addr;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header Connection '';
    proxy_buffering off;             # obrigatório para a atualização em tempo real
    proxy_read_timeout 1h;
  }
}
```

Ative o site e gere o certificado:

```bash
sudo ln -s /etc/nginx/sites-available/organiza /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d organiza.seudominio.com.br --redirect -m seu@email.com --agree-tos -n
```

Com o HTTPS ativo, ligue o cookie seguro. No `docker-compose.yml`, troque para `COOKIE_SECURE: "1"` e rode:

```bash
docker compose up -d
```

> Com `COOKIE_SECURE: "1"`, o login **só funciona por HTTPS**. Se tentar entrar por `http://IP:3000`, o PIN parece aceito mas a tela volta para o login.

### 2.5 Firewall

```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
sudo ufw status
```

### 2.6 Primeiro acesso

1. Abra `https://organiza.seudominio.com.br` no celular.
2. Na tela **Primeiro acesso**, informe seu nome e um PIN. Esse usuário será o administrador.
3. Em **Ajustes › Quem tem acesso › Nova pessoa**, cadastre o Diogo e o presidente, cada um com um PIN inicial.
4. Para trazer os dados do Organiza antigo, use **Ajustes › Backup › Importar backup** ou **Colar backup como texto**. Veja a seção 5.
5. No celular, abra o menu do navegador e escolha **Adicionar à tela inicial** para usar como aplicativo.

---

## 3. Backup automático

O banco inteiro é o arquivo `/opt/organiza/data/organiza.db`. O script abaixo faz uma cópia consistente todo dia às 3h e guarda os últimos 30 dias.

```bash
sudo mkdir -p /opt/organiza-backup
sudo crontab -e
```

Adicione esta linha:

```cron
0 3 * * * sqlite3 /opt/organiza/data/organiza.db ".backup '/opt/organiza-backup/organiza-$(date +\%F).db'" && find /opt/organiza-backup -name 'organiza-*.db' -mtime +30 -delete
```

Recomendado: copie também a pasta `/opt/organiza-backup` para fora da VM (outro servidor, storage ou nuvem).

**Restaurar um backup:**

```bash
cd /opt/organiza
docker compose down
cp /opt/organiza-backup/organiza-AAAA-MM-DD.db data/organiza.db
rm -f data/organiza.db-wal data/organiza.db-shm
sudo chown 1000:1000 data/organiza.db
docker compose up -d
```

Também dá para baixar um backup pelo próprio app, em **Ajustes › Backup › Baixar backup** (arquivo `.json`).

---

## 4. Operação do dia a dia

| Tarefa | Comando (dentro de `/opt/organiza`) |
|---|---|
| Ver se está rodando | `docker compose ps` |
| Ver os logs | `docker compose logs -f --tail 100` |
| Reiniciar | `docker compose restart` |
| Parar | `docker compose down` |
| Atualizar para uma versão nova | `git pull && docker compose up -d --build` |
| Uso de CPU e memória | `docker stats organiza-teresina` |
| Tamanho do banco | `du -h data/` |

O container sobe sozinho quando a VM reinicia (`restart: unless-stopped`).

**Problemas comuns**

| Sintoma | Causa provável e solução |
|---|---|
| Container reiniciando, com erro de permissão em `/data` | Rode `sudo chown -R 1000:1000 /opt/organiza/data` |
| Entra com o PIN mas volta para a tela de login | `COOKIE_SECURE` está em `"1"` e o acesso foi feito sem HTTPS |
| O que um usuário lança demora a aparecer para o outro | Falta `proxy_buffering off;` no Nginx |
| Erro ao importar backup grande | Aumente `client_max_body_size` no Nginx (o servidor aceita até 8 MB) |
| "Muitas tentativas" no login | O nome foi bloqueado por 15 min depois de 5 PINs errados. Espere, ou peça ao admin um PIN novo, o que também desbloqueia |

---

## 5. Migração do Organiza antigo (Claude)

1. Cada pessoa que lançou dados no Organiza antigo abre o app **no mesmo celular** em que lançou.
2. Em **Ajustes › Exportar meus dados**, toca em **Enviar arquivo**, **Baixar arquivo** ou **Copiar como texto** e manda para o administrador.
3. O administrador entra no sistema novo e usa **Ajustes › Backup › Importar backup** (arquivo) ou **Colar backup como texto**.

Nada é apagado na importação, e lançamentos repetidos são ignorados. Por isso dá para importar o backup de várias pessoas.

---

## 6. Rodar sem Docker (opcional)

```bash
node --version      # precisa ser 22.13 ou mais novo
cd /opt/organiza
PORT=3000 DATA_DIR=/opt/organiza/data COOKIE_SECURE=1 node --no-warnings server.js
```

Para manter rodando como serviço, crie o arquivo `/etc/systemd/system/organiza.service`:

```ini
[Unit]
Description=Organiza Teresina
After=network.target

[Service]
WorkingDirectory=/opt/organiza
Environment=PORT=3000 DATA_DIR=/opt/organiza/data COOKIE_SECURE=1
ExecStart=/usr/bin/node --no-warnings server.js
Restart=always
User=www-data

[Install]
WantedBy=multi-user.target
```

```bash
sudo chown -R www-data:www-data /opt/organiza/data
sudo systemctl daemon-reload && sudo systemctl enable --now organiza
```

---

## 7. Tecnologia e estrutura

- Node.js 22 sem nenhuma dependência externa (não precisa rodar `npm install`).
- Banco SQLite embutido (`node:sqlite`) em um único arquivo.
- Atualização em tempo real entre aparelhos (Server-Sent Events).
- PIN guardado com hash `scrypt`, sessão em cookie `HttpOnly` + `SameSite=Strict` e cabeçalhos de segurança (CSP).

```
server.js           servidor HTTP + API + SQLite
public/index.html   página
public/app.js       aplicativo (telas, OFX, agenda, documentos)
public/app.css      visual
Dockerfile          imagem Docker
docker-compose.yml  subir com um comando
```

Variáveis de ambiente: `PORT` (padrão 3000), `DATA_DIR` (padrão `./data`) e `COOKIE_SECURE` (`1` com HTTPS).
