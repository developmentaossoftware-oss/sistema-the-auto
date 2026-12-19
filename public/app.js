'use strict';
{
/* ================= idiomas ================= */
const LANGS=[['pt-BR','Português (Brasil)'],['pt-PT','Português (Portugal)'],['en-GB','English'],['es-ES','Español']];
const D={
hello:['Olá','Olá','Hello','Hola'],hi1:['Bom dia','Bom dia','Good morning','Buenos días'],hi2:['Boa tarde','Boa tarde','Good afternoon','Buenas tardes'],hi3:['Boa noite','Boa noite','Good evening','Buenas noches'],
today:['Hoje','Hoje','Today','Hoy'],free:['Dia livre. Nenhum compromisso.','Dia livre. Sem compromissos.','Free day. Nothing scheduled.','Día libre. Sin compromisos.'],
att:['Atenção','Atenção','Heads up','Atención'],agenda:['Agenda','Agenda','Calendar','Agenda'],docs:['Documentos','Documentos','Documents','Documentos'],fin:['Financeiro','Financeiro','Finance','Finanzas'],
nToday:['hoje','hoje','today','hoy'],saved:['guardados','guardados','stored','guardados'],toCat:['a categorizar','por categorizar','to categorise','por categorizar'],
newTask:['Nova tarefa','Nova tarefa','New task','Nueva tarea'],editTask:['Editar tarefa','Editar tarefa','Edit task','Editar tarea'],what:['O que fazer','O que fazer','What to do','Qué hacer'],
detail:['Detalhe (opcional)','Detalhe (opcional)','Detail (optional)','Detalle (opcional)'],day:['Dia','Dia','Day','Día'],hour:['Hora','Hora','Time','Hora'],label:['Etiqueta','Etiqueta','Label','Etiqueta'],
alert:['Aviso','Aviso','Reminder','Aviso'],repeat:['Repetir','Repetir','Repeat','Repetir'],noAlert:['Sem aviso','Sem aviso','No reminder','Sin aviso'],atTime:['Na hora','Na hora','At time','A la hora'],
m15:['15 min antes','15 min antes','15 min before','15 min antes'],h1:['1 hora antes','1 hora antes','1 hour before','1 hora antes'],d1:['1 dia antes','1 dia antes','1 day before','1 día antes'],
noRep:['Não repete','Não repete','Does not repeat','No se repite'],weekly:['Toda semana','Todas as semanas','Every week','Cada semana'],monthly:['Todo mês','Todos os meses','Every month','Cada mes'],
save:['Salvar','Guardar','Save','Guardar'],cancel:['Cancelar','Cancelar','Cancel','Cancelar'],close:['Fechar','Fechar','Close','Cerrar'],del:['Excluir','Eliminar','Delete','Eliminar'],
taskSaved:['Tarefa salva','Tarefa guardada','Task saved','Tarea guardada'],deleted:['Excluído','Eliminado','Deleted','Eliminado'],markDone:['Marcar como feito','Marcar como feito','Mark as done','Marcar como hecho'],
repM:['repete todo mês','repete todos os meses','repeats monthly','se repite cada mes'],repW:['repete toda semana','repete todas as semanas','repeats weekly','se repite cada semana'],withAlert:['com aviso','com aviso','with reminder','con aviso'],
storeDoc:['Guardar documento','Guardar documento','Store document','Guardar documento'],noDocs:['Nenhum documento ainda. Aqui ficam estatuto, atas, contratos, certidões e registros.','Ainda sem documentos. Aqui ficam estatutos, atas, contratos, certidões e registos.','No documents yet. Keep bylaws, minutes, contracts and certificates here.','Aún no hay documentos. Aquí van estatutos, actas, contratos y certificados.'],
name:['Nome','Nome','Name','Nombre'],type:['Tipo','Tipo','Type','Tipo'],validity:['Validade (opcional)','Validade (opcional)','Expiry (optional)','Vencimiento (opcional)'],
v30:['Com validade, o app avisa 30 dias antes de vencer.','Com validade, a app avisa 30 dias antes.','With an expiry date, the app warns 30 days ahead.','Con vencimiento, la app avisa 30 días antes.'],
expIn:['vence em','vence em','expires in','vence en'],expired:['venceu','expirou','expired','venció'],days:['dias','dias','days','días'],cantOpen:['Não consegui abrir este arquivo.','Não consegui abrir este ficheiro.','Could not open this file.','No pude abrir este archivo.'],
docSaved:['Documento guardado','Documento guardado','Document stored','Documento guardado'],
panel:['Painel','Painel','Dashboard','Panel'],moves:['Lançamentos','Movimentos','Transactions','Movimientos'],result:['Resultado do mês','Resultado do mês','Result for the month','Resultado del mes'],
inc:['Entradas','Entradas','Income','Ingresos'],out:['Saídas','Saídas','Spending','Gastos'],all:['Todas','Todas','All','Todas'],accounts:['Contas','Contas','Accounts','Cuentas'],
balance:['Saldo no banco','Saldo no banco','Bank balance','Saldo en el banco'],at:['em','em','on','al'],m12:['Últimos 12 meses','Últimos 12 meses','Last 12 months','Últimos 12 meses'],
outCat:['Saídas por categoria','Saídas por categoria','Spending by category','Gastos por categoría'],incCat:['Entradas por categoria','Entradas por categoria','Income by category','Ingresos por categoría'],
topOut:['Maiores saídas','Maiores saídas','Largest payments','Mayores gastos'],topIn:['Maiores entradas','Maiores entradas','Largest receipts','Mayores ingresos'],
noMoves:['Nada neste mês. Importe o extrato do banco.','Nada neste mês. Importe o extrato do banco.','Nothing this month. Import a bank statement.','Nada este mes. Importa el extracto del banco.'],
import:['Importar extrato','Importar extrato','Import statement','Importar extracto'],impHint:['OFX é o melhor formato: o app lê sozinho e não duplica. PDF de extrato (ex.: Caixa) e CSV também funcionam. PDF escaneado (foto) não é lido.','OFX é o melhor formato: a app lê sozinha e não duplica. PDF de extrato e CSV também funcionam. PDF digitalizado (foto) não é lido.','OFX works best: read on the spot, never duplicated. Statement PDFs and CSV also work. Scanned PDFs are not read.','OFX es el mejor formato: se lee solo y no se duplica. Extractos en PDF y CSV también sirven. Un PDF escaneado no se lee.'],
pdfChk:['Lido do PDF: confira os valores antes de categorizar.','Lido do PDF: confira os valores antes de categorizar.','Read from PDF: check the amounts before categorising.','Leído del PDF: revisa los importes antes de categorizar.'],
search:['Buscar','Pesquisar','Search','Buscar'],onlyTodo:['Só a categorizar','Só por categorizar','Only uncategorised','Solo sin categoría'],more:['Mostrar mais','Mostrar mais','Show more','Mostrar más'],
uncat:['A categorizar','Por categorizar','Uncategorised','Sin categoría'],
catSaved:['Categoria salva','Categoria guardada','Category saved','Categoría guardada'],mkRule:['Criar regra','Criar regra','Make rule','Crear regla'],
rule:['Regra automática','Regra automática','Automatic rule','Regla automática'],ruleTxt:['Quando a descrição tiver','Quando a descrição contiver','When the description contains','Cuando la descripción contenga'],
ruleCat:['Usar a categoria','Usar a categoria','Use category','Usar la categoría'],ruleApply:['Aplicar também aos lançamentos sem categoria','Aplicar também aos movimentos sem categoria','Also apply to uncategorised transactions','Aplicar también a los movimientos sin categoría'],
ruleOk:['Regra criada','Regra criada','Rule created','Regla creada'],applied:['categorizados','categorizados','categorised','categorizados'],
reading:['Lendo','A ler','Reading','Leyendo'],found:['movimentações encontradas','movimentos encontrados','transactions found','movimientos encontrados'],period:['Período','Período','Period','Periodo'],
account:['Conta','Conta','Account','Cuenta'],newAcc:['Nova conta','Nova conta','New account','Nueva cuenta'],bank:['Banco','Banco','Bank','Banco'],accNum:['Número da conta (do extrato)','Número da conta (do extrato)','Account number (from statement)','Número de cuenta (del extracto)'],
doImport:['Importar','Importar','Import','Importar'],impOk:['novos','novos','new','nuevos'],impDup:['já existiam','já existiam','already there','ya existían'],
noLines:['Não encontrei movimentações neste arquivo.','Não encontrei movimentos neste ficheiro.','No transactions found in this file.','No encontré movimientos en este archivo.'],
settings:['Ajustes','Definições','Settings','Ajustes'],lang:['Idioma','Idioma','Language','Idioma'],space:['Nome do espaço','Nome do espaço','Space name','Nombre del espacio'],
cats:['Categorias','Categorias','Categories','Categorías'],rules:['Regras automáticas','Regras automáticas','Automatic rules','Reglas automáticas'],noRules:['Nenhuma regra ainda. Ao categorizar um lançamento, toque em Criar regra.','Ainda sem regras. Ao categorizar um movimento, toque em Criar regra.','No rules yet. After categorising, tap Make rule.','Aún no hay reglas. Al categorizar, toca Crear regla.'],
add:['Adicionar','Adicionar','Add','Añadir'],newCat:['Nova categoria','Nova categoria','New category','Nueva categoría'],noAcc:['Nenhuma conta ainda. Ela é criada na primeira importação.','Ainda sem contas. É criada na primeira importação.','No accounts yet. One is created on first import.','Aún no hay cuentas. Se crea en la primera importación.'],
people:['Quem tem acesso','Quem tem acesso','Who has access','Quién tiene acceso'],
newPin:['Trocar PIN','Mudar PIN','Change PIN','Cambiar PIN'],exit:['Sair','Sair','Sign out','Salir'],
pinIn:['Digite seu nome e PIN para entrar.','Introduza o seu nome e PIN para entrar.','Enter your name and PIN.','Introduce tu nombre y PIN.'],pinBad:['Nome ou PIN incorreto.','Nome ou PIN incorreto.','Wrong name or PIN.','Nombre o PIN incorrecto.'],
locked:['Muitas tentativas. Aguarde 15 minutos e tente de novo.','Demasiadas tentativas. Aguarde 15 minutos.','Too many attempts. Wait 15 minutes.','Demasiados intentos. Espera 15 minutos.'],enter:['Entrar','Entrar','Enter','Entrar'],
forgot:['Esqueceu o PIN? Peça ao administrador para criar um novo.','Esqueceu o PIN? Peça ao administrador um novo.','Forgot your PIN? Ask the administrator for a new one.','¿Olvidaste el PIN? Pide uno nuevo al administrador.'],
first:['Primeiro acesso','Primeiro acesso','First access','Primer acceso'],firstTxt:['Crie o acesso do administrador. Depois você cadastra as outras pessoas em Ajustes.','Crie o acesso do administrador. Depois registe as outras pessoas em Definições.','Create the administrator. Then add other people in Settings.','Crea el administrador. Después añade a las demás personas en Ajustes.'],
yourName:['Seu nome','O seu nome','Your name','Tu nombre'],pin4:['PIN (4 a 6 números)','PIN (4 a 6 números)','PIN (4 to 6 digits)','PIN (4 a 6 números)'],again:['Repita','Repita','Repeat','Repite'],
pinLen:['O PIN precisa ter de 4 a 6 números.','O PIN tem de ter 4 a 6 números.','PIN must be 4 to 6 digits.','El PIN debe tener de 4 a 6 números.'],pinDiff:['Os dois PINs estão diferentes.','Os dois PINs são diferentes.','The PINs do not match.','Los PIN no coinciden.'],
curPin:['PIN atual','PIN atual','Current PIN','PIN actual'],pinNew:['Novo PIN','Novo PIN','New PIN','Nuevo PIN'],pinOk:['PIN alterado','PIN alterado','PIN changed','PIN cambiado'],
create:['Criar acesso','Criar acesso','Create access','Crear acceso'],errSave:['Não foi possível salvar agora.','Não foi possível guardar agora.','Could not save right now.','No se pudo guardar ahora.'],
loading:['Carregando seus dados...','A carregar os dados...','Loading your data...','Cargando tus datos...'],
remind:['Lembrete','Lembrete','Reminder','Recordatorio'],tomorrow:['amanhã','amanhã','tomorrow','mañana'],back:['Voltar','Voltar','Back','Volver'],
tagA:['Clube','Clube','Club','Club'],tagB:['Jogos e treinos','Jogos e treinos','Matches and training','Partidos y entrenos'],tagC:['Administrativo','Administrativo','Admin','Administrativo'],
dt0:['Estatuto','Estatuto','Bylaws','Estatuto'],dt1:['Ata','Ata','Minutes','Acta'],dt2:['Contrato','Contrato','Contract','Contrato'],dt3:['Certidão','Certidão','Certificate','Certificado'],dt4:['Alvará e licença','Alvará e licença','Permit','Permiso y licencia'],dt5:['Registro de atleta','Registo de atleta','Player registration','Ficha de jugador'],dt6:['Nota fiscal','Fatura','Invoice','Factura'],dt7:['Outro','Outro','Other','Otro'],
admin:['admin','admin','admin','admin'],inactive:['inativo','inativo','inactive','inactivo'],newUser:['Nova pessoa','Nova pessoa','New person','Nueva persona'],initPin:['PIN inicial','PIN inicial','Initial PIN','PIN inicial'],
isAdmin:['Pode administrar (pessoas e backup)','Pode administrar (pessoas e backup)','Can administer (people and backup)','Puede administrar (personas y copia)'],userOk:['Pessoa cadastrada','Pessoa registada','Person added','Persona añadida'],
nameTaken:['Já existe alguém com esse nome.','Já existe alguém com esse nome.','That name is already taken.','Ya existe alguien con ese nombre.'],
resetPin:['Novo PIN','Novo PIN','New PIN','Nuevo PIN'],deact:['Desativar','Desativar','Deactivate','Desactivar'],react:['Reativar','Reativar','Reactivate','Reactivar'],
backup:['Backup','Cópia de segurança','Backup','Copia de seguridad'],expBkp:['Baixar backup','Descarregar cópia','Download backup','Descargar copia'],impBkp:['Importar backup','Importar cópia','Import backup','Importar copia'],
bkpHint:['Use "Importar backup" para trazer o arquivo exportado do Organiza antigo. Nada é apagado: lançamentos repetidos são ignorados.','Use "Importar cópia" para trazer o ficheiro do Organiza antigo. Nada é apagado.','Use "Import backup" to bring in the file from the old Organiza. Nothing is deleted.','Usa "Importar copia" para traer el archivo del Organiza antiguo. No se borra nada.'],
bkpOk:['Backup importado','Cópia importada','Backup imported','Copia importada'],bkpBad:['Este arquivo não é um backup do Organiza.','Este ficheiro não é uma cópia do Organiza.','This is not an Organiza backup.','Este archivo no es una copia de Organiza.'],
moveLbl:['lançamentos','movimentos','transactions','movimientos'],tasksLbl:['tarefas','tarefas','tasks','tareas'],docsLbl:['documentos','documentos','documents','documentos'],
offline:['Sem conexão com o servidor. Tentando de novo...','Sem ligação ao servidor. A tentar de novo...','No connection to the server. Retrying...','Sin conexión con el servidor. Reintentando...'],
pinTxt:['Seu PIN protege o app neste aparelho.','O seu PIN protege a app neste aparelho.','Your PIN protects the app on this device.','Tu PIN protege la app en este dispositivo.'],
newMov:['Novo lançamento','Novo movimento','New entry','Nuevo movimiento'],
editMov:['Lançamento','Movimento','Entry','Movimiento'],
typ:['Tipo','Tipo','Type','Tipo'],
typeOut:['Saída','Saída','Expense','Salida'],
typeIn:['Entrada','Entrada','Income','Entrada'],
typeTr:['Transferência entre contas','Transferência entre contas','Transfer between accounts','Transferencia entre cuentas'],
date:['Data','Data','Date','Fecha'],
value:['Valor (R$)','Valor','Amount','Importe'],
desc:['Descrição','Descrição','Description','Descripción'],
obs:['Observação','Observação','Note','Observación'],
obsPh:['Ex.: Manutenção: torneira R$ 120, cano R$ 80. Lençóis R$ 300','Ex.: Manutenção: torneira 120, cano 80. Lençóis 300','E.g. Maintenance: tap 120, pipe 80. Bed sheets 300','Ej.: Mantenimiento: grifo 120, tubo 80. Sábanas 300'],
fromAcc:['Conta de origem','Conta de origem','From account','Cuenta de origen'],
toAcc:['Conta de destino','Conta de destino','To account','Cuenta de destino'],
origOfx:['Veio do extrato','Veio do extrato','From statement','Del extracto'],
origMan:['Lançado à mão','Lançado à mão','Entered manually','Introducido a mano'],
manTag:['à mão','à mão','manual','manual'],
by:['por','por','by','por'],
ofxLock:['Lançamento do extrato: só a categoria e a observação podem ser alteradas.','Movimento do extrato: só a categoria e a observação podem ser alteradas.','Statement entry: only the category and the note can be changed.','Movimiento del extracto: solo se pueden cambiar la categoría y la observación.'],
trLock:['Transferência: para corrigir, exclua e lance de novo.','Transferência: para corrigir, elimine e lance de novo.','Transfer: to fix it, delete it and enter it again.','Transferencia: para corregirla, elimínala y vuelve a introducirla.'],
delMov:['Excluir lançamento','Eliminar movimento','Delete entry','Eliminar movimiento'],
confirmDel:['Toque de novo para confirmar','Toque outra vez para confirmar','Tap again to confirm','Toca otra vez para confirmar'],
movSaved:['Lançamento salvo','Movimento guardado','Entry saved','Movimiento guardado'],
movDel:['Lançamento excluído','Movimento eliminado','Entry deleted','Movimiento eliminado'],
dupFlag:['Possível duplicado','Possível duplicado','Possible duplicate','Posible duplicado'],
dupTxt:['Parece o mesmo lançamento feito à mão em','Parece o mesmo movimento feito à mão em','Looks like the manual entry made on','Parece el mismo movimiento introducido a mano el'],
merge:['Juntar com o lançamento à mão','Juntar com o movimento à mão','Merge with the manual entry','Unir con el movimiento manual'],
notDup:['Não é duplicado','Não é duplicado','Not a duplicate','No es duplicado'],
merged:['Lançamentos juntados','Movimentos juntados','Entries merged','Movimientos unidos'],
impSusp:['parecem iguais a lançamentos feitos à mão','parecem iguais a movimentos feitos à mão','look like manual entries','parecen iguales a movimientos manuales'],
newAccBtn:['+ Nova conta','+ Nova conta','+ New account','+ Nueva cuenta'],
edit:['Editar','Editar','Edit','Editar'],
accType:['Tipo de conta','Tipo de conta','Account type','Tipo de cuenta'],
accCc:['Conta corrente','Conta à ordem','Current account','Cuenta corriente'],
accPp:['Poupança','Poupança','Savings','Ahorro'],
accCx:['Caixa (dinheiro)','Caixa (dinheiro)','Cash','Caja (efectivo)'],
iniBal:['Saldo inicial (R$)','Saldo inicial','Opening balance','Saldo inicial'],
iniDate:['Data do saldo inicial','Data do saldo inicial','Opening balance date','Fecha del saldo inicial'],
archive:['Arquivar conta','Arquivar conta','Archive account','Archivar cuenta'],
unarchive:['Reativar conta','Reativar conta','Restore account','Reactivar cuenta'],
archived:['arquivada','arquivada','archived','archivada'],
accSaved:['Conta salva','Conta guardada','Account saved','Cuenta guardada'],
noAcc2:['Nenhuma conta ainda. Crie uma aqui ou importe um extrato.','Ainda sem contas. Crie uma aqui ou importe um extrato.','No accounts yet. Create one here or import a statement.','Aún no hay cuentas. Crea una aquí o importa un extracto.'],
needAcc:['Crie uma conta primeiro (Ajustes › Nova conta).','Crie uma conta primeiro (Definições › Nova conta).','Create an account first (Settings › New account).','Crea una cuenta primero (Ajustes › Nueva cuenta).'],
sameAcc:['Escolha contas diferentes.','Escolha contas diferentes.','Choose two different accounts.','Elige dos cuentas distintas.'],
valReq:['Informe um valor maior que zero.','Indique um valor maior que zero.','Enter an amount above zero.','Indica un importe mayor que cero.'],
editCat:['Editar categoria','Editar categoria','Edit category','Editar categoría'],
catName:['Nome da categoria','Nome da categoria','Category name','Nombre de la categoría'],
moveUp:['Subir na lista','Subir na lista','Move up','Subir en la lista'],
moveDn:['Descer na lista','Descer na lista','Move down','Bajar en la lista'],
delCatTo:['Ao excluir, mover os lançamentos desta categoria para','Ao eliminar, mover os movimentos desta categoria para','When deleting, move this category\'s entries to','Al eliminar, mover los movimientos de esta categoría a'],
delCat:['Excluir categoria','Eliminar categoria','Delete category','Eliminar categoría'],
catExists:['Já existe uma categoria com esse nome.','Já existe uma categoria com esse nome.','A category with that name already exists.','Ya existe una categoría con ese nombre.'],
catUpd:['Categoria atualizada','Categoria atualizada','Category updated','Categoría actualizada'],
catLocked:['Esta categoria é usada nas transferências e não pode ser alterada.','Esta categoria é usada nas transferências e não pode ser alterada.','This category is used for transfers and cannot be changed.','Esta categoría se usa en las transferencias y no se puede cambiar.'],
pesAcc:['Conta pessoal (o clube devolve)','Conta pessoal (o clube devolve)','Personal account (club pays back)','Cuenta personal (el club devuelve)'],
owner:['Dono da conta','Titular da conta','Account owner','Titular de la cuenta'],
pesTag:['pessoal','pessoal','personal','personal'],
reimb:['Reembolso das contas pessoais','Reembolso das contas pessoais','Personal account refunds','Reembolso de cuentas personales'],
reimbTxt:['Despesas do clube pagas com contas pessoais. Quando o clube devolver, lance como transferência para a conta pessoal (ou categorize o PIX recebido como Transferência). Gastos que não são do clube vão na categoria "Pessoal (fora do clube)".','Despesas do clube pagas com contas pessoais. Quando o clube devolver, lance como transferência para a conta pessoal. Gastos que não são do clube vão na categoria "Pessoal (fora do clube)".','Club expenses paid from personal accounts. When the club pays back, enter a transfer into the personal account. Non-club spending goes in "Pessoal (fora do clube)".','Gastos del club pagados con cuentas personales. Cuando el club devuelva, registra una transferencia a la cuenta personal. Lo que no es del club va en "Pessoal (fora do clube)".'],
toReturn:['falta devolver','falta devolver','still owed','falta devolver'],
paidClub:['despesas do clube','despesas do clube','club expenses','gastos del club'],
sentClub:['transferido','transferido','transferred','transferido'],
returned:['devolvido','devolvido','paid back','devuelto'],
seeMov:['Ver lançamentos','Ver movimentos','See entries','Ver movimientos'],
repResult:['Resultado','Resultado','Result','Resultado'],valCol:['Valor','Valor','Amount','Importe'],
reports:['Relatórios','Relatórios','Reports','Informes'],
thisMonth:['Este mês','Este mês','This month','Este mes'],thisYear:['Este ano','Este ano','This year','Este año'],allTime:['Tudo','Tudo','All time','Todo'],
from:['De','De','From','Desde'],to:['Até','Até','To','Hasta'],
printPdf:['Imprimir / salvar em PDF','Imprimir / guardar em PDF','Print / save as PDF','Imprimir / guardar en PDF'],
repTitle:['Relatório financeiro','Relatório financeiro','Financial report','Informe financiero'],
genAt:['gerado em','gerado em','generated on','generado el'],
byCat:['Por categoria','Por categoria','By category','Por categoría'],byAcc:['Por conta','Por conta','By account','Por cuenta'],
detail:['Lançamentos por categoria','Movimentos por categoria','Entries by category','Movimientos por categoría'],
qty:['Qtd.','Qtd.','Qty','Cant.'],total:['Total','Total','Total','Total'],
tapEdit:['Toque numa categoria para renomear, mudar a ordem ou excluir.','Toque numa categoria para mudar o nome, a ordem ou eliminar.','Tap a category to rename, reorder or delete it.','Toca una categoría para renombrarla, ordenarla o eliminarla.']
};
const LI=()=>Math.max(0,LANGS.findIndex(l=>l[0]===S.lang));
const t=k=>(D[k]||[k])[LI()]||(D[k]||[k])[0];

/* ================= utilitários ================= */
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const pD=s=>{const[a,b,c]=String(s).split('-').map(Number);return new Date(a,(b||1)-1,c||1)};
const tdy=()=>ymd(new Date());const ym=d=>d.getFullYear()+'-'+pad(d.getMonth()+1);
const nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const num=v=>{if(typeof v==='number')return v;let s=String(v||'').trim().replace(/[^\d,.\-]/g,'');if(!s)return 0;
  if(s.includes(',')&&s.includes('.'))s=s.lastIndexOf(',')>s.lastIndexOf('.')?s.replace(/\./g,'').replace(',','.'):s.replace(/,/g,'');else if(s.includes(','))s=s.replace(',','.');return Number(s)||0};
const fmtD=s=>pD(s).toLocaleDateString(S.lang,{day:'2-digit',month:'2-digit'});
const longD=s=>pD(s).toLocaleDateString(S.lang,{weekday:'long',day:'numeric',month:'long'});
const monY=d=>d.toLocaleDateString(S.lang,{month:'long',year:'numeric'});
const monS=d=>d.toLocaleDateString(S.lang,{month:'short'}).replace('.','');
const money=v=>Number(v||0).toLocaleString(S.lang,{style:'currency',currency:(S.esp&&S.esp.moeda)||'BRL'});
const TAGS={A:{k:'tagA',c:'var(--t1)'},B:{k:'tagB',c:'var(--t2)'},C:{k:'tagC',c:'var(--t3)'}};
const tagOf=k=>TAGS[k]||TAGS.A;
const DTYPES=['dt0','dt1','dt2','dt3','dt4','dt5','dt6','dt7'];
const TRANSF='Transferência entre contas';
const PESS='Pessoal (fora do clube)';
const neu=x=>x.cat===TRANSF||x.cat===PESS;
const isPes=id=>{const c=S.contas.find(c=>c.id===id);return !!(c&&c.pes)};
const DEF_CATS={ent:['Patrocínios','Mensalidades de sócios','Bilheteria','Cotas da federação e campeonatos','Doações','Outras entradas',TRANSF],
 sai:['Folha de atletas','Comissão técnica','Taxas da federação e arbitragem','Viagens e hospedagem','Alimentação','Material esportivo','Aluguel de campo','Saúde e fisioterapia','Impostos e tarifas bancárias','Outras saídas',TRANSF]};
const I={
cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
coin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg>',
back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
next:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>',
bell:'<svg class="bell" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a6 6 0 0 0-6 6v4l-2 4h16l-2-4V8a6 6 0 0 0-6-6zm-2 17a2 2 0 0 0 4 0z"/></svg>',
gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.8 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.8-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3.2 14H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 3.2V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.8 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.8H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4M7 9l5-5 5 5M4 20h16"/></svg>'};

/* ================= estado ================= */
const S={view:'boot',lang:'pt-BR',me:null,setup:false,loaded:false,users:[],
 esp:{nome:'Teresina Esporte Clube',moeda:'BRL'},contas:[],cats:DEF_CATS,regras:[],mov:{},tasks:[],arqs:[],
 month:new Date(),sel:tdy(),fm:new Date(),fconta:'',ftab:'panel',todo:false,q:'',lim:60,notified:{}};

/* ================= camada de dados: API do servidor ================= */
async function req(method,url,body){
  const r=await fetch(url,{method,credentials:'same-origin',headers:body!==undefined||method!=='GET'?{'Content-Type':'application/json'}:{},body:body!==undefined?JSON.stringify(body):(method!=='GET'?'{}':undefined)});
  let j=null;try{j=await r.json()}catch(e){}
  if(r.status===401&&j&&j.erro==='sessao'){sessionLost();throw Object.assign(new Error('sessao'),{status:401})}
  if(!r.ok)throw Object.assign(new Error((j&&j.erro)||'erro'),{status:r.status,body:j});
  return j}
const Store={subs:[],
 sub(col,cb){const f=async()=>{try{cb(await req('GET','/api/docs?col='+encodeURIComponent(col)))}catch(e){}};this.subs.push({match:p=>p.split('/')[0]===col,f});return f()},
 subDoc(p,cb){const f=async()=>{try{cb(await req('GET','/api/doc?path='+encodeURIComponent(p)))}catch(e){}};this.subs.push({match:x=>x===p,f});return f()},
 refresh(p){const seen=new Set();this.subs.forEach(s=>{if(s.match(p)&&!seen.has(s.f)){seen.add(s.f);s.f()}})},
 refreshAll(){return Promise.all(this.subs.map(s=>s.f()))},
 set:(p,v)=>req('PUT','/api/doc?path='+encodeURIComponent(p),v),
 del:p=>req('DELETE','/api/doc?path='+encodeURIComponent(p))};
let es=null,pend={},pt=null;
function listen(){if(es)es.close();es=new EventSource('/api/events');
  es.onmessage=e=>{try{const{path}=JSON.parse(e.data);pend[path]=1;clearTimeout(pt);pt=setTimeout(()=>{const ps=Object.keys(pend);pend={};ps.forEach(p=>Store.refresh(p))},250)}catch(x){}};
  es.onopen=()=>{if(S.offline){S.offline=false;Store.refreshAll()}};
  es.onerror=()=>{S.offline=true}}
let wq=Promise.resolve();
const write=fn=>(wq=wq.then(fn).catch(e=>{if(e.status!==401)toast(t('errSave'));throw e}));
const setDoc=(p,v)=>{const{id,upd,by,...data}=v;return write(()=>Store.set(p,data))};
const delDoc=p=>write(()=>Store.del(p));
function sessionLost(){if(!S.me)return;S.me=null;S.view='auth';if(es){es.close();es=null}closeSheet();$('#main').dataset.v='';render()}

/* ================= movimentos ================= */
const allMov=()=>{const out=[];Object.values(S.mov).forEach(d=>(d.itens||[]).forEach(it=>out.push({...it,conta:d.conta,doc:d.id})));return out};
const isOut=it=>it.v<0;
const catList=it=>{const l=isOut(it)?S.cats.sai:S.cats.ent;return isPes(it.conta)?[...l,PESS]:l};
function ruleFor(it){const ds=String(it.desc||'').toLowerCase();for(const r of S.regras){if(r.k&&ds.includes(r.k.toLowerCase())&&catList(it).includes(r.cat))return r.cat}return ''}
async function saveMovDoc(id,conta,mes,itens){S.mov[id]={id,conta,mes,itens};await setDoc('mov/'+id,{conta,mes,itens})}
/* altera um mês/conta lendo a versão mais recente na hora de gravar, para reduzir o risco de uma pessoa apagar a alteração da outra */
function updMov(id,conta,mes,fn){return write(async()=>{let lat=null;try{lat=await req('GET','/api/doc?path='+encodeURIComponent('mov/'+id))}catch(e){if(e.status===401)throw e}const cur=lat&&Array.isArray(lat.itens)?[...lat.itens]:(S.mov[id]?[...S.mov[id].itens]:[]);const itens=fn(cur);S.mov[id]={id,conta,mes,itens};await Store.set('mov/'+id,{conta,mes,itens})})}
const movId=(conta,d)=>conta+'_'+String(d).slice(0,7);
const who=()=>(S.me&&S.me.nome)||'';
const findMov=(doc,id)=>allMov().find(x=>x.doc===doc&&x.id===id);
async function setCat(docId,itId,cat){const d=S.mov[docId];if(!d)return;await updMov(docId,d.conta,d.mes,ls=>ls.map(x=>x.id===itId?{...x,cat}:x))}
function accBal(c){const its=allMov().filter(x=>x.conta===c.id);
  if(c.saldo&&c.saldo.d)return{v:c.saldo.v+its.filter(x=>x.orig==='man'&&x.d>c.saldo.d).reduce((s,x)=>s+x.v,0),d:c.saldo.d};
  if(c.ini)return{v:Number(c.ini.v||0)+its.filter(x=>!c.ini.d||x.d>=c.ini.d).reduce((s,x)=>s+x.v,0),d:''};
  return null}
const accTypeName=k=>({cc:t('accCc'),pp:t('accPp'),cx:t('accCx')}[k]||'');
const activeAccs=()=>S.contas.filter(c=>!c.arq);
async function applyRules(){let n=0;for(const d of Object.values(S.mov)){let ch=false;const itens=d.itens.map(x=>{if(x.cat)return x;const c=ruleFor(x);if(c){ch=true;n++;return{...x,cat:c}}return x});if(ch)await saveMovDoc(d.id,d.conta,d.mes,itens)}return n}

/* ================= leitura do extrato OFX ================= */
async function readText(file){const buf=await file.arrayBuffer();try{return new TextDecoder('utf-8',{fatal:true}).decode(buf)}catch(e){return new TextDecoder('windows-1252').decode(buf)}}
const isOfx=txt=>/<OFX>|OFXHEADER|<STMTTRN>/i.test(txt);
function parseOfx(txt){
  const g=(b,f)=>{const m=b.match(new RegExp('<'+f+'>([^<\\r\\n]+)','i'));return m?m[1].trim():''};
  const acct=g(txt,'ACCTID'),bank=g(txt,'BANKID')||g(txt,'ORG');
  const lb=(txt.match(/<LEDGERBAL>[\s\S]*?(<\/LEDGERBAL>|<AVAILBAL>|$)/i)||[''])[0];
  const bal=lb?{v:num(g(lb,'BALAMT').replace(',','.')),d:(g(lb,'DTASOF')||'').slice(0,8)}:null;
  const ls=[];txt.split(/<STMTTRN>/i).slice(1).forEach(b=>{const d=g(b,'DTPOSTED'),v=Number(g(b,'TRNAMT').replace(',','.'))||0;
    if(d.length>=8&&v){const dd=d.slice(0,4)+'-'+d.slice(4,6)+'-'+d.slice(6,8);const desc=[g(b,'NAME'),g(b,'MEMO')].filter((x,i,a)=>x&&a.indexOf(x)===i).join(' · ').slice(0,90);
      ls.push({id:(g(b,'FITID')||'')+'|'+dd+'|'+v.toFixed(2),d:dd,v,desc})}});
  if(bal&&bal.d.length===8)bal.d=bal.d.slice(0,4)+'-'+bal.d.slice(4,6)+'-'+bal.d.slice(6,8);else if(bal)bal.d='';
  return{acct,bank,bal,ls}}

/* ---------- extrato em PDF (texto, sem OCR). Feito para o extrato da Caixa; serve para outros no mesmo formato:
   DATA | Nº DOC | HISTÓRICO | VALOR (C/D ou -) | SALDO (C/D) ---------- */
const PDFJS='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
let pdfLib=null;
function loadPdfJs(){if(window.pdfjsLib)return Promise.resolve(window.pdfjsLib);
  if(!pdfLib)pdfLib=new Promise((ok,ko)=>{const sc=document.createElement('script');sc.src=PDFJS+'pdf.min.js';
    sc.onload=()=>{window.pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS+'pdf.worker.min.js';ok(window.pdfjsLib)};sc.onerror=()=>{pdfLib=null;ko(new Error('pdfjs'))};document.head.append(sc)});
  return pdfLib}
async function pdfLines(file){const lib=await loadPdfJs(),doc=await lib.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise,out=[];
  for(let n=1;n<=doc.numPages;n++){const pg=await doc.getPage(n),tc=await pg.getTextContent(),rows=[];
    tc.items.forEach(it=>{const s=it.str;if(!s||!s.trim())return;const x=it.transform[4],y=it.transform[5];
      let r=rows.find(r=>Math.abs(r.y-y)<=2.5);if(!r){r={y,it:[]};rows.push(r)}r.it.push({x,s})});
    rows.sort((a,b)=>b.y-a.y).forEach(r=>out.push(r.it.sort((a,b)=>a.x-b.x).map(i=>i.s.trim()).join(' ').replace(/\s+/g,' ').trim()))}
  return out}
function parsePdfLines(lines){
  const all=lines.join('\n'),acctM=all.match(/(?:conta|c\/c|cc)\s*[:\-]?\s*([\d.\-\/ ]{5,25}\d)/i),bank=/caixa\s+econ/i.test(all)?'Caixa Econômica Federal':'';
  const yAny=(all.match(/\d{2}\/\d{2}\/(\d{4})/)||[])[1]||String(new Date().getFullYear());
  const MONEY=/(-\s?)?(?:R\$\s?)?\d{1,3}(?:\.\d{3})*,\d{2}(?:\s?[CD](?![A-Za-zÀ-ú]))?/g;
  const mv=s=>{const neg=/^-/.test(s)||/D$/.test(s.trim()),v=Number(s.replace(/[^\d,]/g,'').replace(',','.'));return{v:neg?-v:v,mk:/^-|[CD]$/.test(s.trim())}};
  const ls=[],seen={};let prevSaldo=null,bal=null;
  for(const l of lines){const dm=l.match(/^(\d{2})\/(\d{2})(?:\/(\d{2,4}))?\b/);if(!dm)continue;
    const y=dm[3]?(dm[3].length===2?'20'+dm[3]:dm[3]):yAny,d=y+'-'+dm[2]+'-'+dm[1];
    if(+dm[2]<1||+dm[2]>12||+dm[1]<1||+dm[1]>31)continue;
    const rest=l.slice(dm[0].length),ms=[...rest.matchAll(MONEY)];if(!ms.length)continue;
    let desc=rest.slice(0,ms[0].index).replace(/^\s*\d{1,12}\s+/,'').replace(/\s+/g,' ').trim();
    const isSaldo=/^saldo\b|saldo anterior|saldo do dia|saldo final|s\s?a\s?l\s?d\s?o/i.test(desc)||(!desc&&ms.length===1&&/saldo/i.test(rest));
    const val=mv(ms[0][0]),sal=ms.length>1?mv(ms[ms.length-1][0]):null;
    if(isSaldo){const sv=sal||val;prevSaldo=sv.v;bal={v:sv.v,d};continue}
    let v=val.v;
    if(!val.mk&&sal&&prevSaldo!==null){const dif=Math.round((sal.v-prevSaldo)*100)/100;if(Math.abs(Math.abs(dif)-Math.abs(v))<0.005)v=dif}
    if(sal){prevSaldo=sal.v;bal={v:sal.v,d}}
    if(!v)continue;desc=desc.slice(0,90);
    const base=d+'|'+v.toFixed(2)+'|'+desc;seen[base]=(seen[base]||0)+1;ls.push({id:'pdf|'+base+'|'+seen[base],d,v,desc})}
  return{acct:acctM?acctM[1].replace(/\s+/g,''):'',bank,bal,ls,pdf:true}}
async function parsePdf(file){return parsePdfLines(await pdfLines(file))}

/* ================= agenda ================= */
function occurs(x,ds){if(x.data===ds)return true;if(!x.rep||ds<x.data)return false;const a=pD(x.data),b=pD(ds);
  if(x.rep==='mensal')return a.getDate()===b.getDate();if(x.rep==='semanal')return Math.round((b-a)/864e5)%7===0;return false}
const isDone=(x,ds)=>(x.feitos||[]).includes(ds);const hasAviso=x=>x.aviso!==''&&x.aviso!=null;
const dayTasks=ds=>S.tasks.filter(x=>occurs(x,ds)).sort((a,b)=>(a.hora||'99').localeCompare(b.hora||'99'));
function dayInfo(ds){const ts=dayTasks(ds);return{ts,tags:[...new Set(ts.map(x=>x.tag||'A'))],bell:ts.some(x=>hasAviso(x)&&!isDone(x,ds))}}
const dots=tags=>'<span class="dots">'+tags.map(k=>`<i style="background:${tagOf(k).c}"></i>`).join('')+'</span>';
const topbar=(title,extra='')=>`<div class="band"><div class="bar"><button class="icon" data-act="home" aria-label="${t('back')}">${I.back}</button><h1 style="font-size:26px">${esc(title)}</h1>${extra}</div></div>`;

/* ================= telas ================= */
function vHome(){
  const now=new Date(),h=now.getHours(),hi=h<12?t('hi1'):h<18?t('hi2'):t('hi3');
  const st=new Date(now);st.setDate(now.getDate()-now.getDay());let wk='';
  for(let i=0;i<7;i++){const d=new Date(st);d.setDate(st.getDate()+i);const ds=ymd(d),inf=dayInfo(ds);
    wk+=`<button class="wd ${ds===tdy()?'on':''}" data-act="openDay" data-v="${ds}" aria-label="${esc(longD(ds))}"><small>${esc(d.toLocaleDateString(S.lang,{weekday:'narrow'}))}</small><b>${d.getDate()}</b>${dots(inf.tags)}</button>`}
  const ts=dayTasks(tdy()),al=[];
  S.arqs.forEach(a=>{if(!a.validade)return;const dd=Math.round((pD(a.validade)-pD(tdy()))/864e5);if(dd<=30)al.push(`<div class="trow"><span class="tag"><i style="background:var(--acc)"></i></span><button class="tmain" data-act="viewArq" data-v="${esc(a.id)}"><span><b>${esc(a.nome)} · ${dd<0?t('expired'):t('expIn')+' '+dd+' '+t('days')}</b><small>${fmtD(a.validade)}</small></span></button></div>`)});
  const nc=allMov().filter(x=>!x.cat).length;
  if(nc)al.push(`<div class="trow"><span class="tag"><i style="background:var(--acc)"></i></span><button class="tmain" data-act="toTodo"><span><b>${nc} ${t('toCat')}</b><small>${t('fin')}</small></span></button></div>`);
  return `<div class="band"><div class="bar"><div style="flex:1"><p class="mut" style="margin:0 0 4px">${esc(S.esp.nome)} · <span class="cap" style="display:inline-block">${esc(longD(tdy()))}</span></p><h1>${hi}, ${esc((S.me&&S.me.nome)||'')}</h1></div><button class="icon" data-act="ajustes" aria-label="${t('settings')}">${I.gear}</button></div><div class="week">${wk}</div></div>
  ${S.offline?`<p class="note warn">${t('offline')}</p>`:''}
  <section class="card"><h2>${t('today')}</h2><div class="list">${ts.length?ts.map(x=>taskRow(x,tdy())).join(''):`<p class="empty">${t('free')}</p>`}</div></section>
  ${al.length?`<section class="card"><h2>${t('att')}</h2><div class="list">${al.join('')}</div></section>`:''}
  <div class="doors"><button class="big a" data-act="go" data-v="agenda">${I.cal}<span><b>${t('agenda')}</b><small>${ts.length} ${t('nToday')}</small></span></button>
  <button class="big d" data-act="go" data-v="docs">${I.doc}<span><b>${t('docs')}</b><small>${S.arqs.length} ${t('saved')}</small></span></button>
  <button class="big f" data-act="go" data-v="fin">${I.coin}<span><b>${t('fin')}</b><small class="mut">${S.contas.length} ${t('accounts').toLowerCase()}${nc?' · '+nc+' '+t('toCat'):''}</small></span></button></div>`}
function taskRow(x,ds){const dn=isDone(x,ds);
  return `<div class="trow ${dn?'done':''}"><button class="ck ${dn?'on':''}" data-act="toggle" data-v="${esc(x.id)}|${ds}" aria-label="${t('markDone')}"><span>${dn?I.check:''}</span></button>
  <button class="tmain" data-act="editTask" data-v="${esc(x.id)}"><span class="hr">${esc(x.hora||'--:--')}</span><span><b>${esc(x.titulo)}</b>${x.sub?`<small>${esc(x.sub)}</small>`:''}<small class="tag"><i style="background:${tagOf(x.tag).c}"></i>${t(tagOf(x.tag).k)}${x.rep?' · '+(x.rep==='mensal'?t('repM'):t('repW')):''}</small></span></button>
  ${hasAviso(x)&&!dn?`<span style="color:var(--acc)">${I.bell}</span>`:''}</div>`}
function vAgenda(){
  const y=S.month.getFullYear(),m=S.month.getMonth(),first=new Date(y,m,1),dim=new Date(y,m+1,0).getDate(),n=Math.ceil((first.getDay()+dim)/7)*7;
  let g='';for(let i=0;i<7;i++)g+=`<div class="h">${esc(new Date(2023,0,1+i).toLocaleDateString(S.lang,{weekday:'narrow'}))}</div>`;
  for(let i=0;i<n;i++){const d=new Date(y,m,1-first.getDay()+i),ds=ymd(d),inf=dayInfo(ds);
    g+=`<button class="cell ${d.getMonth()!==m?'out':''} ${ds===tdy()?'td':''} ${ds===S.sel?'sel':''}" data-act="day" data-v="${ds}" aria-label="${esc(longD(ds))}">${d.getDate()}${dots(inf.tags)}${inf.bell?I.bell:''}</button>`}
  const ts=dayTasks(S.sel);
  return topbar(t('agenda'))+`<section class="card"><div class="mnav"><button class="icon" data-act="mon" data-v="-1">${I.back}</button><h2 class="cap">${esc(monY(S.month))}</h2><button class="pill" data-act="today">${t('today')}</button><button class="icon" data-act="mon" data-v="1">${I.next}</button></div>
  <div class="grid">${g}</div><div class="legend">${Object.values(TAGS).map(x=>`<span class="tag"><i style="background:${x.c}"></i>${t(x.k)}</span>`).join('')}<span class="tag" style="color:var(--acc)">${I.bell}<span class="mut">${t('withAlert')}</span></span></div></section>
  <section class="card"><h2 class="cap">${esc(longD(S.sel))}</h2><div class="list">${ts.length?ts.map(x=>taskRow(x,S.sel)).join(''):`<p class="empty">${t('free')}</p>`}</div></section>
  <button class="fab" data-act="newTask">${I.plus} ${t('newTask')}</button>`}
function vDocs(){
  const grp=Object.entries(TAGS).map(([k,x])=>{const xs=S.arqs.filter(a=>(a.tag||'A')===k);return xs.length?`<section class="card"><h2 class="tag" style="font:700 18px 'Inter Tight',Inter,sans-serif;color:var(--ink);margin-bottom:12px"><i style="background:${x.c}"></i>${t(x.k)}</h2><div class="agrid">${xs.map(a=>`<button class="acard" data-act="viewArq" data-v="${esc(a.id)}"><img src="${a.img&&a.img.startsWith('data:image/')?esc(a.img):''}" alt=""><div><b>${esc(a.nome)}</b><small class="mut">${t(a.tipo||'dt7')}${a.validade?' · '+fmtD(a.validade):''}</small></div></button>`).join('')}</div></section>`:''}).join('');
  return topbar(t('docs'))+`<label class="addb" for="fArq">${I.up} ${t('storeDoc')}</label>`+(grp||`<section class="card"><p class="empty">${t('noDocs')}</p></section>`)}

/* ---------- financeiro ---------- */
function finRows(){return allMov().filter(x=>!S.fconta||x.conta===S.fconta)}
const sumIn=r=>r.filter(x=>x.v>0&&!neu(x)).reduce((s,x)=>s+x.v,0);
const sumOut=r=>r.filter(x=>x.v<0&&!neu(x)).reduce((s,x)=>s-x.v,0);
function hbars(rows,cls){const by={};rows.forEach(x=>{const c=x.cat||t('uncat');by[c]=(by[c]||0)+Math.abs(x.v)});const e=Object.entries(by).sort((a,b)=>b[1]-a[1]),mx=e[0]?e[0][1]:1,tot=e.reduce((s,x)=>s+x[1],0)||1;
  return e.length?e.map(([c,v])=>`<div class="hrow"><span title="${esc(c)}">${esc(c)}</span><span class="tr"><i class="${cls}" style="width:${Math.max(2,v/mx*100)}%;${c===t('uncat')?'background:var(--mut)':''}"></i></span><span class="val" style="font-size:14px">${money(v)} <small class="mut">${Math.round(v/tot*100)}%</small></span></div>`).join(''):`<p class="empty">—</p>`}

/* ---------- reembolso das contas pessoais (o clube devolve) ---------- */
function reimbCard(){const ps=S.contas.filter(c=>c.pes&&(!c.arq||S.fconta===c.id)&&(!S.fconta||S.fconta===c.id));if(!ps.length)return'';const all=allMov();
  return `<section class="card"><h2>${t('reimb')}</h2><p class="mut" style="font-size:13px;margin:0 0 6px">${t('reimbTxt')}</p>${ps.map(c=>{const its=all.filter(x=>x.conta===c.id);
    const pago=its.filter(x=>x.v<0&&x.cat&&!neu(x)).reduce((s,x)=>s-x.v,0),env=its.filter(x=>x.v<0&&x.cat===TRANSF).reduce((s,x)=>s-x.v,0),
      dev=its.filter(x=>x.v>0&&x.cat===TRANSF).reduce((s,x)=>s+x.v,0),pend=its.filter(x=>!x.cat).length,falta=pago+env-dev;
    return `<div class="acc" style="flex-direction:column;gap:4px"><div style="display:flex;justify-content:space-between;gap:8px"><b>${esc(c.nome)}${c.dono?' · '+esc(c.dono):''}</b><span class="val ${falta>0.005?'neg':''}">${money(falta)}</span></div>
    <small class="mut">${t('toReturn')} · ${t('paidClub')} ${money(pago)}${env?' · '+t('sentClub')+' '+money(env):''} · ${t('returned')} ${money(dev)}${pend?` · <span class="todo-n">${pend}</span> ${t('toCat')}`:''}</small>
    <button class="pill" data-act="seeAcc" data-v="${esc(c.id)}" style="align-self:flex-start">${t('seeMov')}</button></div>`}).join('')}</section>`}

/* ---------- relatórios (período, contas, tipo e categorias; imprimir/PDF) ---------- */
function repState(){if(!S.r){const y=new Date().getFullYear();S.r={from:y+'-01-01',to:tdy(),acc:[],cat:[],typ:'out'}}return S.r}
function vRep(){const r=repState(),accName=id=>(S.contas.find(c=>c.id===id)||{}).nome||'—';
  const base=allMov().filter(x=>!neu(x)&&(!r.from||x.d>=r.from)&&(!r.to||x.d<=r.to)&&(!r.acc.length||r.acc.includes(x.conta)));
  const byTyp=base.filter(x=>r.typ==='all'||(r.typ==='out'?x.v<0:x.v>0));
  const catsAvail=[...new Set([...(r.typ!=='in'?S.cats.sai:[]),...(r.typ!=='out'?S.cats.ent:[])].filter(c=>c!==TRANSF))];
  const rows=byTyp.filter(x=>!r.cat.length||r.cat.includes(x.cat||''));
  const groups={};rows.forEach(x=>{const k=x.cat||t('uncat');(groups[k]=groups[k]||[]).push(x)});
  const gl=Object.entries(groups).map(([k,ls])=>({k,ls:ls.sort((a,b)=>a.d.localeCompare(b.d)),v:ls.reduce((s,x)=>s+x.v,0)})).sort((a,b)=>Math.abs(b.v)-Math.abs(a.v));
  const ent=rows.filter(x=>x.v>0).reduce((s,x)=>s+x.v,0),sai=rows.filter(x=>x.v<0).reduce((s,x)=>s-x.v,0),totAbs=gl.reduce((s,g)=>s+Math.abs(g.v),0)||1;
  const byAcc={};rows.forEach(x=>{byAcc[x.conta]=(byAcc[x.conta]||0)+x.v});
  const chip=(act,v,on,lbl)=>`<button class="fchip ${on?'on':''}" data-act="${act}" data-v="${esc(v)}">${esc(lbl)}</button>`;
  const filt=`<section class="card noprint">
   <div class="chips" style="margin-bottom:8px">${chip('rPer','m',0,t('thisMonth'))}${chip('rPer','y',0,t('thisYear'))}${chip('rPer','all',0,t('allTime'))}</div>
   <div class="dates"><label class="f">${t('from')}<input type="date" data-chg="rd" data-v="from" value="${esc(r.from)}"></label><label class="f">${t('to')}<input type="date" data-chg="rd" data-v="to" value="${esc(r.to)}"></label></div>
   <h3 style="margin:6px 0">${t('typ')}</h3><div class="chips">${chip('rTyp','out',r.typ==='out',t('typeOut'))}${chip('rTyp','in',r.typ==='in',t('typeIn'))}${chip('rTyp','all',r.typ==='all',t('all'))}</div>
   <h3 style="margin:12px 0 6px">${t('accounts')}</h3><div class="chips">${chip('rAcc','',!r.acc.length,t('all'))}${S.contas.map(c=>chip('rAcc',c.id,r.acc.includes(c.id),c.nome)).join('')}</div>
   <h3 style="margin:12px 0 6px">${t('cats')}</h3><div class="chips">${chip('rCat','*',!r.cat.length,t('all'))}${catsAvail.map(c=>chip('rCat',c,r.cat.includes(c),c)).join('')}${chip('rCat','',r.cat.includes(''),t('uncat'))}</div>
   <button class="btn w" data-act="rPrint" style="margin-top:14px">${t('printPdf')}</button></section>`;
  const fullD=d=>d.slice(8,10)+'/'+d.slice(5,7)+'/'+d.slice(0,4),per=(r.from?fullD(r.from):'…')+' – '+(r.to?fullD(r.to):'…'),accTxt=r.acc.length?r.acc.map(accName).join(', '):t('all'),catTxt=r.cat.length?r.cat.map(c=>c||t('uncat')).join(', '):t('all');
  return filt+`<div id="rep">
   <div class="rhead"><h1 style="margin:0 0 4px;font-size:20px">${esc(S.esp&&S.esp.nome||'')} · ${t('repTitle')}</h1><p style="margin:0 0 10px;font-size:12px">${t('period')}: ${per} · ${t('accounts')}: ${esc(accTxt)} · ${t('cats')}: ${esc(catTxt)} · ${t('genAt')} ${fullD(tdy())}</p></div>
   <div class="res"><small>${t('repResult')} · ${per}</small><span class="n">${money(ent-sai)}</span><div class="io"><div><small>${t('inc')}</small><br><b>${money(ent)}</b></div><div><small>${t('out')}</small><br><b>${money(sai)}</b></div></div></div>
   <section class="card"><h2>${t('byCat')}</h2>${gl.length?`<table class="rtab"><thead><tr><th>${t('cats')}</th><th class="n">${t('qty')}</th><th class="n">${t('valCol')}</th><th class="n">%</th></tr></thead><tbody>${gl.map(g=>`<tr><td>${esc(g.k)}</td><td class="n">${g.ls.length}</td><td class="n">${money(g.v)}</td><td class="n">${Math.round(Math.abs(g.v)/totAbs*100)}%</td></tr>`).join('')}</tbody><tfoot><tr><td>${t('total')}</td><td class="n">${rows.length}</td><td class="n">${money(ent-sai)}</td><td></td></tr></tfoot></table>`:`<p class="empty">${t('noMoves')}</p>`}</section>
   ${Object.keys(byAcc).length>1?`<section class="card"><h2>${t('byAcc')}</h2><table class="rtab"><tbody>${Object.entries(byAcc).map(([a,v])=>`<tr><td>${esc(accName(a))}</td><td class="n">${money(v)}</td></tr>`).join('')}</tbody></table></section>`:''}
   ${gl.length?`<section class="card"><h2>${t('detail')}</h2>${gl.map(g=>`<details class="rcat"><summary><b>${esc(g.k)} <small class="mut">(${g.ls.length})</small></b><span class="val ${g.v<0?'neg':'pos'}">${money(g.v)}</span></summary>
     <table class="rtab"><tbody>${g.ls.map(x=>`<tr><td style="white-space:nowrap">${fmtD(x.d)}</td><td>${esc(x.desc||'—')}${x.obs?`<br><small class="mut" style="white-space:pre-line">${esc(x.obs)}</small>`:''}${S.contas.length>1?`<br><small class="mut">${esc(accName(x.conta))}</small>`:''}</td><td class="n">${money(x.v)}</td></tr>`).join('')}</tbody></table></details>`).join('')}</section>`:''}
  </div>`}
function rPrint(){const ds=[...document.querySelectorAll('#rep details')],was=ds.map(d=>d.open);ds.forEach(d=>d.open=true);document.body.classList.add('printing');
  const done=()=>{document.body.classList.remove('printing');ds.forEach((d,i)=>d.open=was[i]);removeEventListener('afterprint',done)};addEventListener('afterprint',done);
  try{print()}catch(e){done()}setTimeout(()=>{if(document.body.classList.contains('printing')&&!matchMedia('print').matches)done()},60000)}
function vFin(){
  const k=ym(S.fm),rows=finRows(),mr=rows.filter(x=>x.d.startsWith(k)),ent=sumIn(mr),sai=sumOut(mr),res=ent-sai;
  const accChips=`<div class="chips" style="margin-bottom:12px"><button class="fchip ${!S.fconta?'on':''}" data-act="fconta" data-v="">${t('all')}</button>${S.contas.filter(c=>!c.arq||S.fconta===c.id).map(c=>`<button class="fchip ${S.fconta===c.id?'on':''}" data-act="fconta" data-v="${esc(c.id)}">${esc(c.nome)}</button>`).join('')}</div>`;
  const seg=`<div class="seg"><button class="${S.ftab==='panel'?'on':''}" data-act="ftab" data-v="panel">${t('panel')}</button><button class="${S.ftab==='mov'?'on':''}" data-act="ftab" data-v="mov">${t('moves')}${(()=>{const n=mr.filter(x=>!x.cat).length;return n?` <span class="todo-n">${n}</span>`:''})()}</button><button class="${S.ftab==='rep'?'on':''}" data-act="ftab" data-v="rep">${t('reports')}</button></div>`;
  const tb=topbar(t('fin'),`<button class="icon" data-act="ajustes" aria-label="${t('settings')}">${I.gear}</button>`);
  if(S.ftab==='rep')return tb+seg+vRep();
  const head=tb+
   `<div class="mnav"><button class="icon" data-act="fmon" data-v="-1">${I.back}</button><h2 class="cap">${esc(monY(S.fm))}</h2><button class="icon" data-act="fmon" data-v="1">${I.next}</button></div>${accChips}
   <div class="acts"><label class="addb" for="fExt">${I.up} ${t('import')}</label><button class="addb" data-act="newMov">${I.plus} ${t('newMov')}</button></div>
   `+seg;
  if(S.ftab==='mov')return head+vMov(mr);
  const six=[];for(let i=11;i>=0;i--){const d=new Date(S.fm.getFullYear(),S.fm.getMonth()-i,1),kk=ym(d),rr=rows.filter(x=>x.d.startsWith(kk));six.push({l:monS(d),i:sumIn(rr),o:sumOut(rr),cur:i===0})}
  const m6=Math.max(1,...six.map(x=>Math.max(x.i,x.o)));
  const top=(arr)=>arr.slice(0,5).map(x=>`<div class="drow"><div class="dmain"><b>${esc(x.desc||'—')}</b><small class="mut">${fmtD(x.d)} · ${esc(x.cat||t('uncat'))}${x.obs?' · '+esc(x.obs):''}</small></div><span class="val ${x.v<0?'neg':'pos'}">${money(x.v)}</span></div>`).join('')||`<p class="empty">—</p>`;
  const accs=S.contas.filter(c=>S.fconta?c.id===S.fconta:!c.arq);
  const nTodo=mr.filter(x=>!x.cat).length;
  return head+(mr.length?'':`<p class="note">${t('noMoves')}</p>`)+`
  <div class="res"><small>${t('result')}</small><span class="n">${money(res)}</span><div class="io"><div><small>${t('inc')}</small><br><b>${money(ent)}</b></div><div><small>${t('out')}</small><br><b>${money(sai)}</b></div></div></div>
  ${nTodo?`<button class="note warn" data-act="toTodo" style="width:100%;text-align:left;border:0"><b>${nTodo} ${t('toCat')}</b> · ${t('moves')}</button>`:''}
  ${accs.length?`<section class="card"><h2>${t('balance')}</h2>${accs.map(c=>{const b=accBal(c);return `<div class="acc"><span><b>${esc(c.nome)}</b><br><small class="mut">${esc([accTypeName(c.tipo),c.banco].filter(Boolean).join(' · '))}${b&&b.d?' · '+t('at')+' '+fmtD(b.d):''}</small></span><span class="val">${b?money(b.v):'—'}</span></div>`}).join('')}</section>`:''}
  ${reimbCard()}
  <section class="card"><h2>${t('m12')}</h2><div class="cols">${six.map(x=>`<div class="col ${x.cur?'cur':''}"><div class="bars"><i class="in" style="height:${x.i/m6*100}%" title="${esc(x.l)} ${money(x.i)}"></i><i class="out" style="height:${x.o/m6*100}%" title="${esc(x.l)} ${money(x.o)}"></i></div><small>${esc(x.l)}</small></div>`).join('')}</div>
  <div class="legend"><span class="tag"><i style="background:var(--brand2)"></i>${t('inc')}</span><span class="tag"><i style="background:var(--acc)"></i>${t('out')}</span></div></section>
  <section class="card"><h2>${t('outCat')}</h2>${hbars(mr.filter(x=>x.v<0&&!neu(x)),'')}</section>
  <section class="card"><h2>${t('incCat')}</h2>${hbars(mr.filter(x=>x.v>0&&!neu(x)),'g')}</section>
  <section class="card"><h2>${t('topOut')}</h2>${top(mr.filter(x=>x.v<0&&!neu(x)).sort((a,b)=>a.v-b.v))}</section>
  <section class="card"><h2>${t('topIn')}</h2>${top(mr.filter(x=>x.v>0&&!neu(x)).sort((a,b)=>b.v-a.v))}</section>`}
function vMov(mr){
  const q=S.q.toLowerCase();let ls=mr.filter(x=>(!S.todo||!x.cat)&&(!q||(String(x.desc)+' '+String(x.obs||'')).toLowerCase().includes(q))).sort((a,b)=>b.d.localeCompare(a.d)||a.v-b.v);
  const accName=id=>(S.contas.find(c=>c.id===id)||{}).nome||'';
  return `<div class="search"><input class="inp" id="q" type="search" placeholder="${t('search')}" value="${esc(S.q)}" aria-label="${t('search')}"></div>
  <label class="chk"><input type="checkbox" data-chg="todo" ${S.todo?'checked':''}> ${t('onlyTodo')}</label>
  <section class="card">${ls.length?ls.slice(0,S.lim).map(x=>`<div class="drow"><div class="dmain"><button class="linkb" data-act="editMov" data-v="${esc(x.doc)}|${esc(x.id)}" aria-label="${t('edit')}: ${esc(x.desc||'')}"><b title="${esc(x.desc)}">${esc(x.desc||'—')}</b><small class="mut">${fmtD(x.d)}${S.contas.length>1?' · '+esc(accName(x.conta)):''}${x.orig==='man'?`<span class="badge">${t('manTag')}</span>`:''}${x.susp?`<span class="badge warn">${t('dupFlag')}</span>`:''}</small></button>${x.obs?`<details class="obsd"><summary>${t('obs')}</summary><p>${esc(x.obs)}</p></details>`:''}</div>
    <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px"><span class="val ${x.v<0?'neg':'pos'}">${money(x.v)}</span>
    <select class="${x.cat?'':'todo'}" data-chg="cat" data-v="${esc(x.doc)}" data-it="${esc(x.id)}" aria-label="${t('cats')}"><option value="">${t('uncat')}</option>${catList(x).map(c=>`<option ${c===x.cat?'selected':''}>${esc(c)}</option>`).join('')}</select></div></div>`).join('')
    +(ls.length>S.lim?`<button class="btn sec w" data-act="more" style="margin-top:10px">${t('more')} (${ls.length-S.lim})</button>`:''):`<p class="empty">${t('noMoves')}</p>`}</section>`}

/* ================= entrada (login por nome + PIN) ================= */
function vAuth(){
  if(!S.setup)return `<div class="auth"><div class="logo">${I.coin}</div><p class="mut" style="margin:0 0 4px">${esc(S.esp.nome)}</p><h1>Organiza</h1><p class="mut">${t('pinIn')}</p>
  <form id="fLogin"><label class="f">${t('name')}<input id="ln" required maxlength="40" autocomplete="username" autocapitalize="words"></label>
  <label class="f">PIN<input class="pin" id="pin" type="password" inputmode="numeric" maxlength="6" autocomplete="current-password" required></label>
  <p id="pinErr" style="color:var(--bad);min-height:24px;margin:0 0 8px" role="alert"></p><button class="btn w">${t('enter')}</button></form>
  <p class="mut" style="font-size:14px;margin-top:14px">${t('forgot')}</p>
  <label class="f" style="margin-top:10px">${t('lang')}<select id="lg">${LANGS.map(([c,n])=>`<option value="${c}" ${c===S.lang?'selected':''}>${n}</option>`).join('')}</select></label></div>`;
  return `<div class="auth"><div class="logo">${I.coin}</div><p class="mut" style="margin:0 0 4px">${esc(S.esp.nome)}</p><h1>${t('first')}</h1><p class="mut">${t('firstTxt')}</p>
  <form id="fNew"><label class="f">${t('lang')}<select id="lg">${LANGS.map(([c,n])=>`<option value="${c}" ${c===S.lang?'selected':''}>${n}</option>`).join('')}</select></label>
  <label class="f">${t('yourName')}<input id="nm" required maxlength="40" autocomplete="username"></label>
  <div class="two"><label class="f">${t('pin4')}<input class="pin" id="p1" type="password" inputmode="numeric" maxlength="6" required autocomplete="new-password"></label><label class="f">${t('again')}<input class="pin" id="p2" type="password" inputmode="numeric" maxlength="6" required autocomplete="new-password"></label></div>
  <p id="newErr" style="color:var(--bad);min-height:24px;margin:0 0 8px" role="alert"></p><button class="btn w">${t('create')}</button></form></div>`}
const digits=el=>el&&el.addEventListener('input',()=>{el.value=el.value.replace(/\D/g,'')});
function bindAuth(){
  const lg=$('#lg');if(lg)lg.onchange=()=>{S.lang=lg.value;try{localStorage.setItem('org-lang',S.lang)}catch(e){}$('#main').dataset.v='';render()};
  const f1=$('#fLogin');if(f1){const pin=$('#pin'),ln=$('#ln');digits(pin);try{ln.value=localStorage.getItem('org-nome')||''}catch(e){}setTimeout(()=>(ln.value?pin:ln).focus(),50);
    f1.onsubmit=async e=>{e.preventDefault();const er=$('#pinErr');er.textContent='';const b=f1.querySelector('.btn');b.disabled=true;
      try{await req('POST','/api/login',{nome:ln.value.trim(),pin:pin.value});try{localStorage.setItem('org-nome',ln.value.trim())}catch(x){}await start()}
      catch(x){er.textContent=x.status===429?t('locked'):t('pinBad');pin.value='';pin.focus()}finally{b.disabled=false}}}
  const f2=$('#fNew');if(f2){digits($('#p1'));digits($('#p2'));f2.onsubmit=async e=>{e.preventDefault();const a=$('#p1').value,b=$('#p2').value,er=$('#newErr');
    if(!/^\d{4,6}$/.test(a)){er.textContent=t('pinLen');return}if(a!==b){er.textContent=t('pinDiff');return}
    try{await req('POST','/api/setup',{nome:$('#nm').value.trim(),pin:a,lang:S.lang});try{localStorage.setItem('org-nome',$('#nm').value.trim())}catch(x){}S.setup=false;await start()}catch(x){er.textContent=t('errSave')}}}}

function render(){const m=$('#main');document.documentElement.lang=S.lang;
  if(S.view==='boot'||(S.me&&!S.loaded)){m.dataset.v='';m.innerHTML=`<div class="auth"><div class="logo">${I.coin}</div><h1>Organiza</h1><p class="mut"><span class="spin"></span>${t('loading')}</p></div>`;return}
  if(!S.me){const key='auth'+S.setup+S.lang;if(m.dataset.v===key)return;m.dataset.v=key;m.innerHTML=vAuth();bindAuth();return}
  const qf=document.activeElement&&document.activeElement.id==='q',pos=qf?document.activeElement.selectionStart:0;
  m.dataset.v=S.view;m.innerHTML=S.view==='agenda'?vAgenda():S.view==='docs'?vDocs():S.view==='fin'?vFin():vHome();
  if(qf){const q=$('#q');if(q){q.focus();try{q.setSelectionRange(pos,pos)}catch(e){}}}}

/* ================= folhas (formulários) ================= */
let onClose=null;
function openSheet(html,bind){const p=$('#panel');p.innerHTML=html;$('#sheet').hidden=false;p.scrollTop=0;bind&&bind(p)}
function closeSheet(){$('#sheet').hidden=true;$('#panel').innerHTML='';onClose&&onClose();onClose=null}
$('#sheet').addEventListener('click',e=>{if(e.target.id==='sheet')closeSheet()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#sheet').hidden)closeSheet()});
let tt;function toast(s,label,fn){const el=$('#toast');$('#tmsg').textContent=s;const old=el.querySelector('button');if(old)old.remove();
  if(label){const b=document.createElement('button');b.textContent=label;b.onclick=()=>{el.hidden=true;fn()};el.append(b)}el.hidden=false;clearTimeout(tt);tt=setTimeout(()=>el.hidden=true,label?7000:4000)}
const tagChips=cur=>`<div class="chips">${Object.entries(TAGS).map(([k,x])=>`<label class="chip"><input type="radio" name="tag" value="${k}" ${k===(cur||'A')?'checked':''}><span><i style="background:${x.c}"></i>${t(x.k)}</span></label>`).join('')}</div>`;
const val=(p,s)=>p.querySelector(s).value;const radio=p=>(p.querySelector('input[name=tag]:checked')||{}).value||'A';
const opts=(arr,cur)=>arr.map(([v,l])=>`<option value="${v}" ${String(cur??'')===v?'selected':''}>${l}</option>`).join('');

function taskSheet(x){const n=!x;x=x||{id:nid(),data:S.view==='agenda'?S.sel:tdy(),hora:'08:00',tag:'A',aviso:'0',rep:''};
  openSheet(`<h2>${n?t('newTask'):t('editTask')}</h2><form id="ft">
  <label class="f">${t('what')}<input id="ti" value="${esc(x.titulo||'')}" required maxlength="80"></label>
  <label class="f">${t('detail')}<input id="su" value="${esc(x.sub||'')}" maxlength="120"></label>
  <div class="two"><label class="f">${t('day')}<input id="da" type="date" value="${esc(x.data)}" required></label><label class="f">${t('hour')}<input id="ho" type="time" value="${esc(x.hora||'')}"></label></div>
  <p style="font-size:14px;font-weight:600;margin:0 0 6px">${t('label')}</p>${tagChips(x.tag)}
  <div class="two" style="margin-top:12px"><label class="f">${t('alert')}<select id="av">${opts([['',t('noAlert')],['0',t('atTime')],['15',t('m15')],['60',t('h1')],['1440',t('d1')]],x.aviso)}</select></label>
  <label class="f">${t('repeat')}<select id="rp">${opts([['',t('noRep')],['semanal',t('weekly')],['mensal',t('monthly')]],x.rep)}</select></label></div>
  <div class="btns"><button class="btn">${t('save')}</button><button type="button" class="btn sec" data-act="close">${t('cancel')}</button></div>
  ${n?'':`<button type="button" class="btn dan w" id="dl" style="margin-top:8px">${t('del')}</button>`}</form>`,p=>{
    p.querySelector('#ft').onsubmit=async e=>{e.preventDefault();const r={titulo:val(p,'#ti').trim(),sub:val(p,'#su').trim(),data:val(p,'#da'),hora:val(p,'#ho'),tag:radio(p),aviso:val(p,'#av'),rep:val(p,'#rp'),feitos:x.feitos||[]};
      try{await setDoc('tasks/'+x.id,r);closeSheet();S.sel=r.data;S.month=pD(r.data);toast(t('taskSaved'))}catch(z){}};
    const d=p.querySelector('#dl');if(d)d.onclick=async()=>{await delDoc('tasks/'+x.id);closeSheet();toast(t('deleted'))}})}

let pdfP=null;
function loadPdf(){return pdfP||(pdfP=new Promise((ok,no)=>{const base='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';const a=document.createElement('script');a.src=base+'pdf.min.js';a.onerror=no;
  a.onload=()=>{window.pdfjsLib.GlobalWorkerOptions.workerSrc=base+'pdf.worker.min.js';ok(window.pdfjsLib)};document.head.append(a)}).catch(e=>{pdfP=null;throw e}))}
async function fileCanvas(f){if(f.type==='application/pdf'||/\.pdf$/i.test(f.name)){const lib=await loadPdf();const doc=await lib.getDocument({data:new Uint8Array(await f.arrayBuffer()),isEvalSupported:false}).promise;const pg=await doc.getPage(1),vp=pg.getViewport({scale:1.6}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;return c}
  const u=URL.createObjectURL(f);try{const im=new Image();im.src=u;await im.decode();const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext('2d').drawImage(im,0,0);return c}finally{URL.revokeObjectURL(u)}}
function thumb(c){const sc=(mx,q)=>{const k=Math.min(1,mx/Math.max(c.width,c.height)),o=document.createElement('canvas');o.width=Math.round(c.width*k);o.height=Math.round(c.height*k);const g=o.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,o.width,o.height);g.drawImage(c,0,0,o.width,o.height);return o.toDataURL('image/jpeg',q)};let u=sc(1000,.65);if(u.length>200000)u=sc(700,.5);return u}
async function onArq(file){if(!file)return;openSheet(`<h2>${t('storeDoc')}</h2><p class="note"><span class="spin"></span>${t('reading')}...</p>`);
  let c;try{c=await fileCanvas(file)}catch(e){openSheet(`<h2>${t('storeDoc')}</h2><p class="note warn">${t('cantOpen')}</p><button class="btn sec w" data-act="close">${t('close')}</button>`);return}
  arqSheet({id:nid(),tag:'A',img:thumb(c),nome:file.name.replace(/\.[^.]+$/,'').slice(0,40),tipo:'dt2',validade:''},true)}
function arqSheet(a,isNew){
  openSheet(`<h2>${isNew?t('storeDoc'):esc(a.nome)}</h2>${a.img&&a.img.startsWith('data:image/')?`<img class="prev" src="${esc(a.img)}" alt="">`:''}
  <form id="fa"><label class="f">${t('name')}<input id="an" value="${esc(a.nome||'')}" required maxlength="40"></label>
  <div class="two"><label class="f">${t('type')}<select id="at">${opts(DTYPES.map(k=>[k,t(k)]),a.tipo)}</select></label><label class="f">${t('validity')}<input id="av" type="date" value="${esc(a.validade||'')}"></label></div>
  <p style="font-size:14px;font-weight:600;margin:0 0 6px">${t('label')}</p>${tagChips(a.tag)}<p class="mut" style="font-size:13px;margin:10px 0 0">${t('v30')}</p>
  <div class="btns" style="margin-top:12px"><button class="btn">${t('save')}</button><button type="button" class="btn sec" data-act="close">${isNew?t('cancel'):t('close')}</button></div>
  ${isNew?'':`<button type="button" class="btn dan w" id="dl" style="margin-top:8px">${t('del')}</button>`}</form>`,p=>{
    p.querySelector('#fa').onsubmit=async e=>{e.preventDefault();try{await setDoc('arquivos/'+a.id,{img:a.img,nome:val(p,'#an').trim(),tipo:val(p,'#at'),validade:val(p,'#av'),tag:radio(p)});closeSheet();toast(t('docSaved'))}catch(x){}};
    const dl=p.querySelector('#dl');if(dl)dl.onclick=async()=>{await delDoc('arquivos/'+a.id);closeSheet();toast(t('deleted'))}})}

/* ---------- importar extrato OFX ---------- */
async function onExt(file){if(!file)return;openSheet(`<h2>${t('import')}</h2><p class="note"><span class="spin"></span>${t('reading')} ${esc(file.name)}...</p>`);
  let r;try{if(/\.pdf$/i.test(file.name)||file.type==='application/pdf')r=await parsePdf(file);else{const txt=await readText(file);r=/<OFX>|OFXHEADER|<STMTTRN>/i.test(txt)?parseOfx(txt):parseCsv(txt)}}catch(e){r={ls:[]}}
  if(!r.ls.length){openSheet(`<h2>${t('import')}</h2><p class="note warn">${t('noLines')}</p><p class="mut">${t('impHint')}</p><button class="btn sec w" data-act="close">${t('close')}</button>`);return}
  const ds=r.ls.map(l=>l.d).sort(),match=r.acct&&S.contas.find(c=>c.acct&&c.acct===r.acct);
  const def=match?match.id:(r.acct?'_new':(S.contas[0]?S.contas[0].id:'_new'));
  openSheet(`<h2>${t('import')}</h2><p class="note"><b>${r.ls.length}</b> ${t('found')}<br>${t('period')}: ${fmtD(ds[0])} – ${fmtD(ds[ds.length-1])}</p>${r.pdf?`<div class="note warn">${t('pdfChk')}${r.ls.slice(0,5).map(l=>`<div class="acc" style="font-size:13px"><span>${fmtD(l.d)} · ${esc(l.desc||'—')}</span><span class="val ${l.v<0?'neg':'pos'}" style="font-size:13px">${money(l.v)}</span></div>`).join('')}</div>`:''}
  <form id="fi"><label class="f">${t('account')}<select id="ic">${S.contas.filter(c=>!c.arq||c.id===def).map(c=>`<option value="${esc(c.id)}" ${c.id===def?'selected':''}>${esc(c.nome)}</option>`).join('')}<option value="_new" ${def==='_new'?'selected':''}>+ ${t('newAcc')}</option></select></label>
  <div id="nbox" ${def==='_new'?'':'hidden'}><label class="f">${t('name')}<input id="inm" maxlength="40" placeholder="Conta principal"></label><div class="two"><label class="f">${t('bank')}<input id="ibk" maxlength="40" value="${esc(r.bank||'')}"></label><label class="f">${t('accNum')}<input id="iac" maxlength="30" value="${esc(r.acct||'')}"></label></div></div>
  <div class="btns"><button class="btn">${t('doImport')}</button><button type="button" class="btn sec" data-act="close">${t('cancel')}</button></div></form>`,p=>{
    const sel=p.querySelector('#ic');sel.onchange=()=>{p.querySelector('#nbox').hidden=sel.value!=='_new'};
    p.querySelector('#fi').onsubmit=async e=>{e.preventDefault();const b=p.querySelector('.btn');b.disabled=true;b.innerHTML='<span class="spin"></span>';
      try{let cid=sel.value,contas=[...S.contas];
        if(cid==='_new'){cid=nid();contas.push({id:cid,nome:val(p,'#inm').trim()||(val(p,'#ibk').trim()||t('account'))+' '+(val(p,'#iac').slice(-4)),banco:val(p,'#ibk').trim(),acct:val(p,'#iac').trim()})}
        const ci=contas.findIndex(c=>c.id===cid);if(r.bal&&r.bal.d&&(!contas[ci].saldo||contas[ci].saldo.d<=r.bal.d))contas[ci]={...contas[ci],saldo:r.bal};
        if(r.acct&&!contas[ci].acct)contas[ci]={...contas[ci],acct:r.acct};
        S.contas=contas;await setDoc('config/contas',{lista:contas});
        const byM={};r.ls.forEach(l=>{(byM[l.d.slice(0,7)]=byM[l.d.slice(0,7)]||[]).push(l)});let nw=0,dup=0,sus=0;
        const mans=allMov().filter(x=>x.conta===cid&&x.orig==='man'&&!x.par),used=new Set();
        for(const [mes,ls] of Object.entries(byM)){const id=cid+'_'+mes,cur=S.mov[id]?[...S.mov[id].itens]:[],ids=new Set(cur.map(x=>x.id));
          ls.forEach(l=>{if(ids.has(l.id)){dup++;return}ids.add(l.id);nw++;const it={id:l.id,d:l.d,v:l.v,desc:l.desc,cat:'',orig:'ofx'};it.cat=ruleFor(it);
            const m=mans.find(x=>!used.has(x.doc+'|'+x.id)&&Math.abs(x.v-l.v)<0.005&&Math.abs(pD(x.d)-pD(l.d))<=3*864e5);if(m){used.add(m.doc+'|'+m.id);it.susp={doc:m.doc,id:m.id,d:m.d};sus++}cur.push(it)});
          if(ls.length)await saveMovDoc(id,cid,mes,cur)}
        closeSheet();S.fconta='';S.fm=pD(ds[ds.length-1]);S.view='fin';render();toast(`${nw} ${t('impOk')} · ${dup} ${t('impDup')}`+(sus?` · ${sus} ${t('impSusp')}`:''))}
      catch(x){b.disabled=false;b.textContent=t('doImport')}}})}

/* ---------- regras ---------- */
const cleanKey=s=>String(s||'').split('·')[0].replace(/\d{2}\/\d{2}(\/\d{2,4})?/g,'').replace(/[\d*#]{3,}/g,'').replace(/\s+/g,' ').trim().slice(0,30);
function ruleSheet(it,cat){openSheet(`<h2>${t('rule')}</h2><form id="fr"><label class="f">${t('ruleTxt')}<input id="rk" value="${esc(cleanKey(it.desc))}" required maxlength="40"></label>
  <label class="f">${t('ruleCat')}<select id="rc">${catList(it).map(c=>`<option ${c===cat?'selected':''}>${esc(c)}</option>`).join('')}</select></label>
  <label class="chk"><input type="checkbox" id="ra" checked> ${t('ruleApply')}</label>
  <div class="btns" style="margin-top:10px"><button class="btn">${t('mkRule')}</button><button type="button" class="btn sec" data-act="close">${t('cancel')}</button></div></form>`,p=>{
  p.querySelector('#fr').onsubmit=async e=>{e.preventDefault();const r={k:val(p,'#rk').trim(),cat:val(p,'#rc')},ap=p.querySelector('#ra').checked;if(!r.k)return;
    S.regras=[...S.regras.filter(x=>x.k.toLowerCase()!==r.k.toLowerCase()),r];await setDoc('config/regras',{lista:S.regras});closeSheet();
    const n=ap?await applyRules():0;toast(t('ruleOk')+(n?` · ${n} ${t('applied')}`:''))}})}

/* ---------- pessoas (admin) ---------- */
async function loadUsers(){try{S.users=await req('GET','/api/users')}catch(e){S.users=[]}}
function userSheet(){
  openSheet(`<h2>${t('newUser')}</h2><form id="fu"><label class="f">${t('name')}<input id="un" required maxlength="40"></label>
  <label class="f">${t('initPin')}<input class="pin" id="up" type="password" inputmode="numeric" maxlength="6" required autocomplete="new-password"></label>
  <label class="chk"><input type="checkbox" id="ua"> ${t('isAdmin')}</label><p id="uErr" style="color:var(--bad);min-height:24px;margin:0 0 8px" role="alert"></p>
  <div class="btns"><button class="btn">${t('add')}</button><button type="button" class="btn sec" data-act="ajustes">${t('cancel')}</button></div></form>`,p=>{
    digits(p.querySelector('#up'));
    p.querySelector('#fu').onsubmit=async e=>{e.preventDefault();const er=p.querySelector('#uErr'),pin=val(p,'#up');if(!/^\d{4,6}$/.test(pin)){er.textContent=t('pinLen');return}
      try{await req('POST','/api/users',{nome:val(p,'#un').trim(),pin,admin:p.querySelector('#ua').checked});await loadUsers();ajustes();toast(t('userOk'))}
      catch(x){er.textContent=x.status===409?t('nameTaken'):t('errSave')}}})}
function resetPinSheet(u){
  openSheet(`<h2>${t('resetPin')} · ${esc(u.nome)}</h2><form id="frp"><label class="f">${t('pinNew')}<input class="pin" id="rp1" type="password" inputmode="numeric" maxlength="6" required autocomplete="new-password"></label>
  <p id="rErr" style="color:var(--bad);min-height:24px;margin:0 0 8px" role="alert"></p><div class="btns"><button class="btn">${t('save')}</button><button type="button" class="btn sec" data-act="ajustes">${t('cancel')}</button></div></form>`,p=>{
    digits(p.querySelector('#rp1'));
    p.querySelector('#frp').onsubmit=async e=>{e.preventDefault();const pin=val(p,'#rp1');if(!/^\d{4,6}$/.test(pin)){p.querySelector('#rErr').textContent=t('pinLen');return}
      try{await req('POST','/api/users/'+encodeURIComponent(u.id),{pin});ajustes();toast(t('pinOk'))}catch(x){p.querySelector('#rErr').textContent=t('errSave')}}})}
function myPinSheet(){
  openSheet(`<h2>${t('newPin')}</h2><form id="fmp"><label class="f">${t('curPin')}<input class="pin" id="mp0" type="password" inputmode="numeric" maxlength="6" required autocomplete="current-password"></label>
  <div class="two"><label class="f">${t('pinNew')}<input class="pin" id="mp1" type="password" inputmode="numeric" maxlength="6" required autocomplete="new-password"></label><label class="f">${t('again')}<input class="pin" id="mp2" type="password" inputmode="numeric" maxlength="6" required autocomplete="new-password"></label></div>
  <p id="mErr" style="color:var(--bad);min-height:24px;margin:0 0 8px" role="alert"></p><div class="btns"><button class="btn">${t('save')}</button><button type="button" class="btn sec" data-act="ajustes">${t('cancel')}</button></div></form>`,p=>{
    ['#mp0','#mp1','#mp2'].forEach(s=>digits(p.querySelector(s)));
    p.querySelector('#fmp').onsubmit=async e=>{e.preventDefault();const er=p.querySelector('#mErr'),a=val(p,'#mp1');
      if(!/^\d{4,6}$/.test(a)){er.textContent=t('pinLen');return}if(a!==val(p,'#mp2')){er.textContent=t('pinDiff');return}
      try{await req('POST','/api/me/pin',{atual:val(p,'#mp0'),novo:a});closeSheet();toast(t('pinOk'))}catch(x){er.textContent=x.status===429?t('locked'):x.status===401?t('pinBad'):t('errSave')}}})}
function pasteSheet(){openSheet(`<h2>${t('impBkp')}</h2><p class="mut" style="font-size:14px">Cole aqui o texto copiado no Organiza antigo (botão "Copiar como texto").</p>
  <textarea id="bt" class="inp" style="min-height:180px;padding:10px;font:13px/1.4 monospace"></textarea>
  <div class="btns" style="margin-top:10px"><button class="btn" id="bgo">${t('doImport')}</button><button type="button" class="btn sec" data-act="ajustes">${t('cancel')}</button></div>`,p=>{
  p.querySelector('#bgo').onclick=()=>importBkpText(p.querySelector('#bt').value)})}
async function onBkp(file){if(!file)return;importBkpText(await readText(file))}
async function importBkpText(txt){let obj;try{obj=JSON.parse(String(txt||'').trim())}catch(e){toast(t('bkpBad'));return}
  const src=obj&&obj.docs?obj.docs:obj;if(!src||typeof src!=='object'||!Object.keys(src).some(k=>/^(mov|tasks|arquivos|config)\//.test(k))){toast(t('bkpBad'));return}
  openSheet(`<h2>${t('impBkp')}</h2><p class="note"><span class="spin"></span>${t('reading')}...</p>`);
  try{const r=await req('POST','/api/import',obj);await Store.refreshAll();closeSheet();toast(`${t('bkpOk')} · ${r.itens} ${t('moveLbl')} · ${r.tasks||0} ${t('tasksLbl')} · ${r.arquivos||0} ${t('docsLbl')}`)}
  catch(x){openSheet(`<h2>${t('impBkp')}</h2><p class="note warn">${x.status===413?'Arquivo grande demais (máx. 8 MB).':t('errSave')}</p><button class="btn sec w" data-act="close">${t('close')}</button>`)}}
/* ---------- lançamento manual, observação e duplicados ---------- */
function catOpts(tp,sel,conta){const l=(tp==='in'?S.cats.ent:S.cats.sai).filter(c=>c!==TRANSF).concat(conta&&isPes(conta)?[PESS]:[]);return `<option value="">${t('uncat')}</option>`+l.map(c=>`<option ${c===sel?'selected':''}>${esc(c)}</option>`).join('')}
function delBtn(p,fn){const b=p.querySelector('#mdel');if(!b)return;let armed=false;b.onclick=async()=>{if(!armed){armed=true;b.textContent=t('confirmDel');return}b.disabled=true;try{await fn();closeSheet();render();toast(t('movDel'))}catch(e){b.disabled=false}}}
async function removeMov(it){
  if(it.par){for(const d of Object.values(S.mov)){if(d.itens.some(x=>x.par===it.par))await updMov(d.id,d.conta,d.mes,ls=>ls.filter(x=>x.par!==it.par))}return}
  const d=S.mov[it.doc];await updMov(it.doc,d.conta,d.mes,ls=>ls.filter(x=>x.id!==it.id))}
function movSheet(it){
  const accs=S.contas.filter(c=>!c.arq||(it&&c.id===it.conta));
  if(!it&&!accs.length){toast(t('needAcc'));return}
  const origin=it?`<p class="note">${it.orig==='man'?t('origMan'):t('origOfx')}${it.por?' '+t('by')+' '+esc(it.por):''}</p>`:'';
  const btnsDel=it&&it.orig==='man'?`<button type="button" class="btn dan w" id="mdel" style="margin-top:10px">${t('delMov')}</button>`:'';
  /* transferência feita à mão: só excluir */
  if(it&&it.par){openSheet(`<h2>${t('typeTr')}</h2>${origin}<p><b>${esc(it.desc||'')}</b><br><span class="mut">${fmtD(it.d)} · ${money(it.v)}</span></p>${it.obs?`<p>${esc(it.obs)}</p>`:''}<p class="note">${t('trLock')}</p>${btnsDel}<button type="button" class="btn sec w" data-act="close" style="margin-top:10px">${t('close')}</button>`,p=>delBtn(p,()=>removeMov(it)));return}
  /* lançamento do extrato: só categoria e observação */
  if(it&&it.orig!=='man'){const tp=it.v<0?'out':'in';
    const m=it.susp&&findMov(it.susp.doc,it.susp.id);
    const dupBox=it.susp?`<div class="note warn"><b>${t('dupFlag')}</b><br>${t('dupTxt')} ${fmtD(it.susp.d)}${m?': '+esc(m.desc||'')+' '+money(m.v):''}.<div class="btns" style="margin-top:8px">${m?`<button type="button" class="btn" id="mmerge">${t('merge')}</button>`:''}<button type="button" class="btn sec" id="mnodup">${t('notDup')}</button></div></div>`:'';
    openSheet(`<h2>${t('editMov')}</h2>${origin}<p><b>${esc(it.desc||'—')}</b><br><span class="mut">${fmtD(it.d)} · </span><span class="val ${it.v<0?'neg':'pos'}">${money(it.v)}</span></p>${dupBox}
    <form id="fm"><label class="f">${t('cats')}<select id="mcat">${catOpts(tp,it.cat,it.conta)}</select></label>
    <label class="f">${t('obs')}<textarea id="mo" maxlength="500" rows="3" placeholder="${t('obsPh')}">${esc(it.obs||'')}</textarea></label>
    <p class="mut" style="font-size:13px;margin:0 0 12px">${t('ofxLock')}</p>
    <div class="btns"><button class="btn">${t('save')}</button><button type="button" class="btn sec" data-act="close">${t('cancel')}</button></div></form>`,p=>{
      const d=S.mov[it.doc];
      p.querySelector('#fm').onsubmit=async e=>{e.preventDefault();const cat=val(p,'#mcat'),obs=val(p,'#mo').trim();
        try{await updMov(it.doc,d.conta,d.mes,ls=>ls.map(x=>x.id===it.id?{...x,cat,obs}:x));closeSheet();render();toast(t('movSaved'))}catch(x){}};
      const nd=p.querySelector('#mnodup');if(nd)nd.onclick=async()=>{try{await updMov(it.doc,d.conta,d.mes,ls=>ls.map(x=>{if(x.id!==it.id)return x;const{susp,...r}=x;return r}));closeSheet();render()}catch(x){}};
      const mg=p.querySelector('#mmerge');if(mg)mg.onclick=async()=>{mg.disabled=true;
        try{const cat=it.cat||m.cat||'',obs=it.obs||m.obs||'';
          await updMov(it.doc,d.conta,d.mes,ls=>ls.filter(x=>!(it.susp.doc===it.doc&&x.id===m.id)).map(x=>{if(x.id!==it.id)return x;const{susp,...r}=x;return{...r,cat,obs}}));
          if(it.susp.doc!==it.doc){const dm=S.mov[it.susp.doc];if(dm)await updMov(dm.id,dm.conta,dm.mes,ls=>ls.filter(x=>x.id!==m.id))}
          closeSheet();render();toast(t('merged'))}catch(x){mg.disabled=false}}});return}
  /* novo lançamento ou edição de um lançamento feito à mão */
  const tp0=it?(it.v<0?'out':'in'):'out',conta0=it?it.conta:(S.fconta&&accs.some(c=>c.id===S.fconta)?S.fconta:accs[0].id);
  const accOpts=sel=>accs.map(c=>`<option value="${esc(c.id)}" ${c.id===sel?'selected':''}>${esc(c.nome)}</option>`).join('');
  const second=accs.find(c=>c.id!==conta0);
  openSheet(`<h2>${it?t('editMov'):t('newMov')}</h2>${origin}<form id="fm">
  <label class="f">${t('typ')}<select id="mt"><option value="out" ${tp0==='out'?'selected':''}>${t('typeOut')}</option><option value="in" ${tp0==='in'?'selected':''}>${t('typeIn')}</option>${!it&&accs.length>1?`<option value="tr">${t('typeTr')}</option>`:''}</select></label>
  <div class="two"><label class="f">${t('date')}<input id="md" type="date" required value="${esc(it?it.d:(ym(S.fm)===ym(new Date())?tdy():ymd(new Date(S.fm.getFullYear(),S.fm.getMonth(),1))))}"></label>
  <label class="f">${t('value')}<input id="mv" inputmode="decimal" required placeholder="0,00" value="${it?esc(String(Math.abs(it.v)).replace('.',',')):''}"></label></div>
  <label class="f">${t('desc')}<input id="mdesc" maxlength="80" value="${esc(it?it.desc||'':'')}"></label>
  <label class="f"><span id="lc">${t('account')}</span><select id="mc">${accOpts(conta0)}</select></label>
  <label class="f" id="bto" hidden>${t('toAcc')}<select id="mc2">${second?accOpts(second.id):''}</select></label>
  <label class="f" id="bcat">${t('cats')}<select id="mcat">${catOpts(tp0,it?it.cat:'',conta0)}</select></label>
  <label class="f">${t('obs')}<textarea id="mo" maxlength="500" rows="3" placeholder="${t('obsPh')}">${esc(it?it.obs||'':'')}</textarea></label>
  <div class="btns"><button class="btn">${t('save')}</button><button type="button" class="btn sec" data-act="close">${t('cancel')}</button></div></form>${btnsDel}`,p=>{
    const sel=p.querySelector('#mt'),sync=()=>{const tr=sel.value==='tr';p.querySelector('#bto').hidden=!tr;p.querySelector('#bcat').hidden=tr;p.querySelector('#lc').textContent=tr?t('fromAcc'):t('account');if(!tr)p.querySelector('#mcat').innerHTML=catOpts(sel.value,val(p,'#mcat'),val(p,'#mc'))};
    sel.onchange=sync;p.querySelector('#mc').onchange=sync;sync();delBtn(p,()=>removeMov(it));
    p.querySelector('#fm').onsubmit=async e=>{e.preventDefault();
      const tp=sel.value,d=val(p,'#md'),v=Math.abs(num(val(p,'#mv'))),desc=val(p,'#mdesc').trim(),conta=val(p,'#mc'),obs=val(p,'#mo').trim();
      if(!d)return;if(!(v>0)){toast(t('valReq'));return}
      const b=p.querySelector('#fm .btn');b.disabled=true;
      try{
        if(tp==='tr'){const to=val(p,'#mc2');if(!to||to===conta){toast(t('sameAcc'));b.disabled=false;return}
          const par=nid(),a={id:'m'+nid(),d,v:-v,desc:desc||t('typeTr'),cat:TRANSF,obs,orig:'man',por:who(),par};
          await updMov(movId(conta,d),conta,d.slice(0,7),ls=>[...ls,a]);
          await updMov(movId(to,d),to,d.slice(0,7),ls=>[...ls,{...a,id:'m'+nid(),v}]);}
        else{const base={d,v:tp==='out'?-v:v,desc,cat:val(p,'#mcat'),obs,orig:'man',por:it&&it.por?it.por:who()},nd=movId(conta,d);
          if(!it)await updMov(nd,conta,d.slice(0,7),ls=>[...ls,{id:'m'+nid(),...base}]);
          else if(nd===it.doc){const od=S.mov[it.doc];await updMov(it.doc,od.conta,od.mes,ls=>ls.map(x=>x.id===it.id?{...x,...base}:x))}
          else{const od=S.mov[it.doc];await updMov(it.doc,od.conta,od.mes,ls=>ls.filter(x=>x.id!==it.id));await updMov(nd,conta,d.slice(0,7),ls=>[...ls,{id:it.id,...base}])}}
        closeSheet();S.fm=pD(d);S.view='fin';render();toast(t('movSaved'))}
      catch(x){b.disabled=false}}})}

/* ---------- contas criadas à mão ---------- */
function accSheet(c){
  openSheet(`<h2>${c?t('account'):t('newAcc')}</h2><form id="fc">
  <label class="f">${t('name')}<input id="cn" value="${esc(c?c.nome:'')}" maxlength="40" required placeholder="Caixa do clube"></label>
  <div class="two"><label class="f">${t('accType')}<select id="ct"><option value="cc" ${!c||!c.tipo||c.tipo==='cc'?'selected':''}>${t('accCc')}</option><option value="pp" ${c&&c.tipo==='pp'?'selected':''}>${t('accPp')}</option><option value="cx" ${c&&c.tipo==='cx'?'selected':''}>${t('accCx')}</option></select></label>
  <label class="f">${t('bank')}<input id="cb" value="${esc(c?c.banco||'':'')}" maxlength="40"></label></div>
  <label class="f">${t('accNum')}<input id="ca" value="${esc(c?c.acct||'':'')}" maxlength="30"></label>
  <label class="chk" style="margin-bottom:6px"><input type="checkbox" id="cpes" ${c&&c.pes?'checked':''}> ${t('pesAcc')}</label>
  <label class="f" id="bdono" ${c&&c.pes?'':'hidden'}>${t('owner')}<input id="cdono" value="${esc(c?c.dono||'':'')}" maxlength="40" placeholder="Armstrong"></label>
  <div class="two"><label class="f">${t('iniBal')}<input id="ci" inputmode="decimal" placeholder="0,00" value="${c&&c.ini?esc(String(c.ini.v).replace('.',',')):''}"></label>
  <label class="f">${t('iniDate')}<input id="cd" type="date" value="${esc(c&&c.ini?c.ini.d||'':tdy())}"></label></div>
  <div class="btns"><button class="btn">${t('save')}</button><button type="button" class="btn sec" data-act="ajustes">${t('cancel')}</button></div></form>
  ${c?`<button type="button" class="btn sec w" id="carq" style="margin-top:10px">${c.arq?t('unarchive'):t('archive')}</button>`:''}`,p=>{
    const cp=p.querySelector('#cpes');cp.onchange=()=>{p.querySelector('#bdono').hidden=!cp.checked};
    p.querySelector('#fc').onsubmit=async e=>{e.preventDefault();const nome=val(p,'#cn').trim();if(!nome)return;
      const iv=val(p,'#ci').trim(),pes=p.querySelector('#cpes').checked,data={nome,tipo:val(p,'#ct'),banco:val(p,'#cb').trim(),acct:val(p,'#ca').trim(),pes,dono:pes?val(p,'#cdono').trim():''};
      if(iv)data.ini={v:num(iv),d:val(p,'#cd')};
      const contas=c?S.contas.map(x=>{if(x.id!==c.id)return x;const n={...x,...data};if(!iv)delete n.ini;return n}):[...S.contas,{id:nid(),...data}];
      try{S.contas=contas;await setDoc('config/contas',{lista:contas});toast(t('accSaved'));ajustes();render()}catch(x){}};
    const ar=p.querySelector('#carq');if(ar)ar.onclick=async()=>{const contas=S.contas.map(x=>x.id===c.id?{...x,arq:!c.arq}:x);
      try{S.contas=contas;if(S.fconta===c.id)S.fconta='';await setDoc('config/contas',{lista:contas});ajustes();render()}catch(x){}}})}

/* ---------- editar categorias ---------- */
function catSheet(k,c){
  if(c===TRANSF){toast(t('catLocked'));return}
  const list=S.cats[k],i=list.indexOf(c);if(i<0)return;
  const others=list.filter(x=>x!==c&&x!==TRANSF);
  openSheet(`<h2>${t('editCat')}</h2><p class="mut" style="margin-top:0">${k==='sai'?t('out'):t('inc')}</p>
  <form id="fk"><label class="f">${t('catName')}<input id="kn" value="${esc(c)}" maxlength="40" required></label>
  <div class="btns"><button class="btn">${t('save')}</button><button type="button" class="btn sec" data-act="ajustes">${t('cancel')}</button></div></form>
  <div class="btns" style="margin-top:12px"><button type="button" class="btn sec" id="kup" ${i===0?'disabled':''}>${t('moveUp')}</button><button type="button" class="btn sec" id="kdn" ${i>=list.length-1||list[i+1]===TRANSF?'disabled':''}>${t('moveDn')}</button></div>
  <h3 style="margin:20px 0 6px">${t('delCat')}</h3>
  <label class="f">${t('delCatTo')}<select id="kto"><option value="">${t('uncat')}</option>${others.map(x=>`<option>${esc(x)}</option>`).join('')}</select></label>
  <button type="button" class="btn dan w" id="kdel">${t('delCat')}</button>`,p=>{
    const sameType=x=>k==='sai'?x.v<0:x.v>0;
    async function moveItems(to){for(const d of Object.values(S.mov)){if(d.itens.some(x=>x.cat===c&&sameType(x)))await updMov(d.id,d.conta,d.mes,ls=>ls.map(x=>x.cat===c&&sameType(x)?{...x,cat:to}:x))}}
    async function saveCats(cats){S.cats=cats;await setDoc('config/categorias',cats)}
    p.querySelector('#fk').onsubmit=async e=>{e.preventDefault();const n=val(p,'#kn').trim();if(!n||n===c){ajustes();return}
      if(list.includes(n)||n===TRANSF){toast(t('catExists'));return}
      try{await saveCats({...S.cats,[k]:list.map(x=>x===c?n:x)});
        const otherHas=S.cats[k==='sai'?'ent':'sai'].includes(c);
        if(!otherHas&&S.regras.some(r=>r.cat===c)){S.regras=S.regras.map(r=>r.cat===c?{...r,cat:n}:r);await setDoc('config/regras',{lista:S.regras})}
        await moveItems(n);toast(t('catUpd'));ajustes();render()}catch(x){}};
    const swap=async j=>{const l=[...list];[l[i],l[j]]=[l[j],l[i]];try{await saveCats({...S.cats,[k]:l});catSheet(k,c)}catch(x){}};
    p.querySelector('#kup').onclick=()=>{if(i>0)swap(i-1)};
    p.querySelector('#kdn').onclick=()=>{if(i<list.length-1&&list[i+1]!==TRANSF)swap(i+1)};
    let armed=false;const del=p.querySelector('#kdel');del.onclick=async()=>{if(!armed){armed=true;del.textContent=t('confirmDel');return}
      const to=val(p,'#kto');del.disabled=true;
      try{await saveCats({...S.cats,[k]:list.filter(x=>x!==c)});
        const otherHas=S.cats[k==='sai'?'ent':'sai'].includes(c);
        if(!otherHas&&S.regras.some(r=>r.cat===c)){S.regras=to?S.regras.map(r=>r.cat===c?{...r,cat:to}:r):S.regras.filter(r=>r.cat!==c);await setDoc('config/regras',{lista:S.regras})}
        await moveItems(to);toast(t('catUpd'));ajustes();render()}catch(x){del.disabled=false}}})}

/* ---------- ajustes ---------- */
function ajustes(){const adm=S.me&&S.me.admin;
  openSheet(`<h2>${t('settings')}</h2>
  <label class="f">${t('lang')}<select data-chg="lang">${LANGS.map(([c,n])=>`<option value="${c}" ${c===S.lang?'selected':''}>${n}</option>`).join('')}</select></label>
  <form id="fe"><label class="f">${t('space')}<input id="en" value="${esc(S.esp.nome)}" maxlength="50"></label></form>
  <h3 style="margin:16px 0 6px">${t('accounts')}</h3>${S.contas.length?S.contas.map(c=>`<div class="lst"><span><b>${esc(c.nome)}</b>${c.arq?`<span class="badge">${t('archived')}</span>`:''}${c.pes?`<span class="badge warn">${t('pesTag')}${c.dono?' · '+esc(c.dono):''}</span>`:''}<br><small class="mut">${esc([accTypeName(c.tipo),c.banco,c.acct].filter(Boolean).join(' · '))}</small></span><button class="pill" data-act="renAcc" data-v="${esc(c.id)}">${t('edit')}</button></div>`).join(''):`<p class="mut">${t('noAcc2')}</p>`}
  <button class="btn sec w" data-act="newAcc" style="margin-top:8px">${t('newAccBtn')}</button>
  <h3 style="margin:16px 0 6px">${t('cats')} · ${t('out')}</h3><p class="mut" style="font-size:13px;margin:0 0 6px">${t('tapEdit')}</p><div class="chips">${S.cats.sai.map(c=>`<button class="fchip" data-act="editCat" data-v="sai|${esc(c)}" title="${t('editCat')}">${esc(c)}</button>`).join('')}</div>
  <div class="search" style="margin-top:8px"><input class="inp" id="ns" placeholder="${t('newCat')}" maxlength="40"><button class="pill" data-act="addCat" data-v="sai">${t('add')}</button></div>
  <h3 style="margin:16px 0 6px">${t('cats')} · ${t('inc')}</h3><div class="chips">${S.cats.ent.map(c=>`<button class="fchip" data-act="editCat" data-v="ent|${esc(c)}" title="${t('editCat')}">${esc(c)}</button>`).join('')}</div>
  <div class="search" style="margin-top:8px"><input class="inp" id="ne" placeholder="${t('newCat')}" maxlength="40"><button class="pill" data-act="addCat" data-v="ent">${t('add')}</button></div>
  <h3 style="margin:16px 0 6px">${t('rules')}</h3>${S.regras.length?S.regras.map((r,i)=>`<div class="lst"><span>“${esc(r.k)}” → <b>${esc(r.cat)}</b></span><button class="pill" data-act="rmRule" data-v="${i}">${t('del')}</button></div>`).join(''):`<p class="mut">${t('noRules')}</p>`}
  <h3 style="margin:16px 0 6px">${t('people')}</h3>${S.users.map(u=>`<div class="lst"><span${u.ativo?'':' class="mut"'}>${esc(u.nome)}${u.admin?`<span class="badge">${t('admin')}</span>`:''}${u.ativo?'':`<span class="badge">${t('inactive')}</span>`}</span>
    ${adm&&u.id!==S.me.id?`<span style="display:flex;gap:6px"><button class="pill" data-act="rstPin" data-v="${esc(u.id)}">PIN</button><button class="pill" data-act="togUser" data-v="${esc(u.id)}">${u.ativo?t('deact'):t('react')}</button></span>`:''}</div>`).join('')}
  ${adm?`<button class="btn sec w" data-act="newUser" style="margin-top:8px">+ ${t('newUser')}</button>
  <h3 style="margin:16px 0 6px">${t('backup')}</h3><p class="mut" style="font-size:14px;margin:0 0 8px">${t('bkpHint')}</p>
  <div class="btns"><a class="btn sec" href="/api/export" download style="display:grid;place-items:center;text-decoration:none">${t('expBkp')}</a><label class="btn sec" for="fBkp" style="display:grid;place-items:center">${t('impBkp')}</label></div><button class="btn sec w" data-act="pasteBkp" style="margin-top:10px">Colar backup como texto</button>`:''}
  <div class="btns" style="margin-top:14px"><button class="btn" data-act="saveEsp">${t('save')}</button><button class="btn sec" data-act="newPin">${t('newPin')}</button><button class="btn sec" data-act="logout">${t('exit')}</button></div>`)}

/* ================= ações ================= */
const ACT={close:closeSheet,
 home:()=>{S.view='home';render();scrollTo(0,0)},go:v=>{S.view=v;render();scrollTo(0,0)},
 openDay:v=>{S.sel=v;S.month=pD(v);S.view='agenda';render();scrollTo(0,0)},day:v=>{S.sel=v;if(pD(v).getMonth()!==S.month.getMonth())S.month=pD(v);render()},
 mon:v=>{S.month=new Date(S.month.getFullYear(),S.month.getMonth()+Number(v),1);render()},today:()=>{S.month=new Date();S.sel=tdy();render()},
 newTask:()=>taskSheet(null),editTask:v=>{const x=S.tasks.find(y=>y.id===v);if(x)taskSheet(x)},
 toggle:async v=>{const[id,ds]=v.split('|'),x=S.tasks.find(y=>y.id===id);if(!x)return;const f=new Set(x.feitos||[]);f.has(ds)?f.delete(ds):f.add(ds);x.feitos=[...f];render();try{await setDoc('tasks/'+id,x)}catch(e){}},
 viewArq:v=>{const a=S.arqs.find(y=>y.id===v);if(a)arqSheet(a,false)},
 toTodo:()=>{S.view='fin';S.ftab='mov';S.todo=true;const ms=allMov().filter(x=>!x.cat).map(x=>x.d).sort();if(ms.length)S.fm=pD(ms[ms.length-1]);render();scrollTo(0,0)},
 fmon:v=>{S.fm=new Date(S.fm.getFullYear(),S.fm.getMonth()+Number(v),1);S.lim=60;render()},fconta:v=>{S.fconta=v;render()},ftab:v=>{S.ftab=v;S.lim=60;render()},more:()=>{S.lim+=100;render()},
 ajustes:async()=>{ajustes();await loadUsers();if(!$('#sheet').hidden&&$('#fe'))ajustes()},
 saveEsp:async()=>{const n=$('#en').value.trim();if(n&&n!==S.esp.nome){S.esp={...S.esp,nome:n};await setDoc('config/espaco',S.esp)}closeSheet();render()},
 renAcc:v=>{const c=S.contas.find(x=>x.id===v);if(c)accSheet(c)},newAcc:()=>accSheet(null),
 newMov:()=>movSheet(null),rPrint,
 rTyp:v=>{const r=repState();r.typ=v;r.cat=[];render()},
 rAcc:v=>{const r=repState();r.acc=v===''?[]:(r.acc.includes(v)?r.acc.filter(x=>x!==v):[...r.acc,v]);render()},
 rCat:v=>{const r=repState();r.cat=v==='*'?[]:(r.cat.includes(v)?r.cat.filter(x=>x!==v):[...r.cat,v]);render()},
 rPer:v=>{const r=repState(),n=new Date();if(v==='m'){r.from=ymd(new Date(n.getFullYear(),n.getMonth(),1));r.to=tdy()}else if(v==='y'){r.from=n.getFullYear()+'-01-01';r.to=tdy()}else{r.from='';r.to=''}render()},seeAcc:v=>{S.fconta=v;S.ftab='mov';S.todo=false;S.lim=60;render();scrollTo(0,0)},editMov:v=>{const k=v.indexOf('|'),it=findMov(v.slice(0,k),v.slice(k+1));if(it)movSheet(it)},
 editCat:v=>{const i=v.indexOf('|');catSheet(v.slice(0,i),v.slice(i+1))},
 addCat:async v=>{const inp=$(v==='sai'?'#ns':'#ne'),n=inp.value.trim();if(!n||S.cats[v].includes(n))return;S.cats={...S.cats,[v]:[...S.cats[v].filter(c=>c!==TRANSF),n,TRANSF]};await setDoc('config/categorias',S.cats);ajustes()},
 rmCat:async v=>{const[k,c]=v.split('|');if(c===TRANSF)return;S.cats={...S.cats,[k]:S.cats[k].filter(x=>x!==c)};await setDoc('config/categorias',S.cats);ajustes()},
 rmRule:async v=>{S.regras=S.regras.filter((_,i)=>i!==Number(v));await setDoc('config/regras',{lista:S.regras});ajustes()},
 newPin:myPinSheet,newUser:userSheet,pasteBkp:pasteSheet,
 rstPin:v=>{const u=S.users.find(x=>x.id===v);if(u)resetPinSheet(u)},
 togUser:async v=>{const u=S.users.find(x=>x.id===v);if(!u)return;try{await req('POST','/api/users/'+encodeURIComponent(v),{ativo:!u.ativo});await loadUsers();ajustes()}catch(e){toast(t('errSave'))}},
 logout:async()=>{closeSheet();try{await req('POST','/api/logout')}catch(e){}S.me=null;S.loaded=false;if(es){es.close();es=null}Store.subs=[];$('#main').dataset.v='';render()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const f=ACT[b.dataset.act];if(f){e.preventDefault();f(b.dataset.v,b)}});
document.addEventListener('input',e=>{if(e.target.id==='q'){S.q=e.target.value;S.lim=60;render()}});
document.addEventListener('change',async e=>{const el=e.target;
  if(el.id==='fArq'){const f=el.files[0];el.value='';onArq(f)}
  else if(el.id==='fExt'){const f=el.files[0];el.value='';onExt(f)}
  else if(el.id==='fBkp'){const f=el.files[0];el.value='';onBkp(f)}
  else if(el.dataset.chg==='todo'){S.todo=el.checked;render()}
  else if(el.dataset.chg==='rd'){repState()[el.dataset.v]=el.value;render()}
  else if(el.dataset.chg==='lang'){S.lang=el.value;try{localStorage.setItem('org-lang',S.lang)}catch(x){}req('POST','/api/me',{lang:S.lang}).catch(()=>{});ajustes();render()}
  else if(el.dataset.chg==='cat'){const docId=el.dataset.v,itId=el.dataset.it,cat=el.value,it=allMov().find(x=>x.doc===docId&&x.id===itId);
    try{await setCat(docId,itId,cat);render();if(cat&&it&&!ruleFor({...it,cat:''}))toast(t('catSaved'),t('mkRule'),()=>ruleSheet(it,cat));else toast(t('catSaved'))}catch(x){}}});

/* ================= lembretes ================= */
function checkAlerts(){if(!S.me)return;const now=new Date(),td=tdy(),tm=new Date(now);tm.setDate(now.getDate()+1);
  [td,ymd(tm)].forEach(ds=>dayTasks(ds).forEach(x=>{if(!hasAviso(x)||isDone(x,ds))return;const[h,m]=(x.hora||'09:00').split(':').map(Number),at=pD(ds);at.setHours(h,m,0,0);
    const from=at-Number(x.aviso)*6e4,key=x.id+ds;if(now>=from&&now<=at.getTime()+36e5&&!S.notified[key]){S.notified[key]=1;toast(t('remind')+': '+(ds===td?t('today').toLowerCase():t('tomorrow'))+' '+(x.hora||'')+' · '+x.titulo)}}))}
setInterval(checkAlerts,30000);

/* ================= início ================= */
async function start(){
  const st=await req('GET','/api/state');S.setup=st.setup;if(st.esp)S.esp={...S.esp,...st.esp};S.me=st.me;
  if(!S.me){S.view='auth';render();return}
  if(S.me.lang)S.lang=S.me.lang;S.view='home';S.loaded=false;Store.subs=[];render();
  await Promise.all([
    Store.subDoc('config/espaco',v=>{if(v)S.esp={...S.esp,...v};render()}),
    Store.subDoc('config/contas',v=>{S.contas=(v&&v.lista)||[];render()}),
    Store.subDoc('config/categorias',v=>{if(v&&v.ent&&v.sai)S.cats={ent:v.ent,sai:v.sai};render()}),
    Store.subDoc('config/regras',v=>{S.regras=(v&&v.lista)||[];render()}),
    Store.sub('mov',docs=>{const m={};docs.forEach(d=>m[d.id]={id:d.id,conta:d.conta,mes:d.mes,itens:d.itens||[]});S.mov=m;render()}),
    Store.sub('tasks',docs=>{S.tasks=docs;render()}),
    Store.sub('arquivos',docs=>{S.arqs=docs;render()})]);
  S.loaded=true;$('#main').dataset.v='';render();listen();loadUsers();checkAlerts()}
async function boot(){
  try{const sv=localStorage.getItem('org-lang');const nl=sv||navigator.language||'pt-BR';S.lang=LANGS.find(l=>l[0]===nl)?nl:nl.startsWith('pt')?'pt-BR':nl.startsWith('es')?'es-ES':nl.startsWith('en')?'en-GB':'pt-BR'}catch(e){}
  render();
  for(;;){try{await start();return}catch(e){$('#main').innerHTML=`<div class="auth"><div class="logo">${I.coin}</div><h1>Organiza</h1><p class="note warn">${t('offline')}</p></div>`;await new Promise(r=>setTimeout(r,5000))}}}
boot();
}
