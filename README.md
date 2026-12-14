# Organiza · Teresina

Agenda, documentos e financeiro do **Teresina Esporte Clube**, para usar no celular.
Versão independente do Claude: roda no seu próprio servidor.

- **Agenda**: tarefas com etiqueta, aviso e repetição semanal ou mensal.
- **Documentos**: estatuto, atas, contratos e certidões, com aviso 30 dias antes de vencer. Não tem OCR: guarda só a imagem.
- **Financeiro**: importa **extratos OFX** (não aceita CSV). Não duplica lançamentos, tem categorias, regras automáticas, saldo por conta, painel do mês e gráfico de 12 meses.
- **Acesso por nome + PIN** (4 a 6 números). Depois de 5 PINs errados, o nome fica bloqueado por 15 minutos.
- Idiomas: português (BR e PT), inglês e espanhol.

## Tecnologia

- Node.js 22 sem nenhuma dependência externa (`npm install` não é necessário).
- Banco SQLite embutido (`node:sqlite`), em um único arquivo: `data/organiza.db`.
- Atualização em tempo real entre aparelhos (Server-Sent Events).
- Frontend em HTML, CSS e JS puros, na pasta `public/`.

## Rodar no servidor (Docker)

```bash
git clone https://github.com/developmentaossoftware-oss/sistema-the-auto.git
cd sistema-the-auto
docker compose up -d --build
```

O sistema fica em `http://IP-DO-SERVIDOR:3000`. Na primeira vez, a tela **Primeiro acesso** cria o administrador.

### HTTPS (recomendado)

Coloque o sistema atrás do proxy que já existe (Nginx, Caddy ou Traefik) com um domínio, por exemplo `organiza.seudominio.com.br`, e mude `COOKIE_SECURE: "1"` no `docker-compose.yml`.

Exemplo para Nginx:

```nginx
location / {
  proxy_pass http://127.0.0.1:3000;
  proxy_set_header Host $host;
  proxy_set_header X-Forwarded-For $remote_addr;
  proxy_http_version 1.1;
  proxy_set_header Connection '';
  proxy_buffering off;          # necessário para o tempo real
  client_max_body_size 10m;     # backup com fotos de documentos
}
```

## Rodar sem Docker

```bash
node --version   # precisa ser 22.13 ou mais novo
npm start        # porta 3000; dados em ./data
```

Variáveis: `PORT` (padrão 3000), `DATA_DIR` (padrão `./data`) e `COOKIE_SECURE=1` quando estiver com HTTPS.

## Pessoas e acesso

- Quem cria o primeiro acesso é o administrador.
- Em **Ajustes › Quem tem acesso**, o administrador cadastra pessoas (nome + PIN inicial), gera um PIN novo para quem esqueceu e desativa quem não deve mais entrar.
- Cada pessoa pode trocar o próprio PIN em **Ajustes › Trocar PIN**.

## Backup e migração do Organiza antigo (Claude)

- **Ajustes › Backup › Baixar backup**: gera um `.json` com tudo.
- **Ajustes › Backup › Importar backup** (arquivo) ou **Colar backup como texto**: traz os dados do Organiza antigo. Nada é apagado e lançamentos repetidos são ignorados.
- No Organiza antigo (artifact do Claude), o botão **Ajustes › Exportar meus dados** gera esse arquivo. Cada pessoa que lançou dados no próprio celular precisa exportar do aparelho dela.
- Para um backup completo do servidor, copie o arquivo `data/organiza.db`.

## Estrutura

```
server.js           servidor HTTP + API + SQLite
public/index.html   página
public/app.js       aplicativo (telas, OFX, agenda, documentos)
public/app.css      visual
Dockerfile          imagem Docker
docker-compose.yml  subir com um comando
```
