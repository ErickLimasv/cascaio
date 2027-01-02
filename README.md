# Cascaio

O Cascaio é um site de controle financeiro pessoal desenvolvido para a **Atividade Extensionista II da UNINTER**. Nele, você pode registrar ganhos e gastos, organizar despesas por estabelecimento e acompanhar os resultados em gráficos.

**[Acessar o Cascaio](https://cascaio.cloud)** · [Enviar feedback pelo Google Forms](https://docs.google.com/forms/d/e/1FAIpQLSdGaNaeihHRjoWQzX9-nRqH1_Tdbng2I_PCzsxNhClyperpzg/viewform?usp=publish-editor)

## Como testar o site

Abra o site no navegador. O cadastro é livre e dispensa confirmação por e-mail. Você não precisa instalar nada.

1. Selecione **Cadastrar-se** e crie uma conta com uma senha exclusiva para o teste.
2. Se aparecer a janela **Salário líquido mensal**, clique em **Cancelar** para seguir com o exemplo.
3. No menu lateral, escolha **Incluir ganho** e registre R$ 1.000,00 no mês atual.
4. Em **Incluir gasto**, registre uma compra de R$ 80,00 na categoria **Mercado**, no mesmo mês.
5. Confira os lançamentos em **Ganhos** e **Gastos**. Abra **Gráficos** para comparar os valores do mês.

> Use valores fictícios. Para documentar a atividade acadêmica, o relatório poderá incluir capturas de tela com o nome cadastrado, a data e o horário de acesso, além das respostas ao formulário.

## Como enviar sua avaliação

Clique em **Dar Feedback** no menu lateral, acima do seu perfil. O formulário abrirá em outra aba. Conte como foi usar o Cascaio e, se quiser, sugira uma melhoria. Evite incluir informações financeiras pessoais na resposta.

## Desenvolvimento local

<details>
<summary>Ver requisitos, configuração e comandos</summary>

O repositório contém a API em `api/` (NestJS, Prisma e PostgreSQL) e a interface em `web/` (React e Vite). Para executar o projeto localmente, use Node.js 24, npm e Docker com o plugin Compose.

### 1. Configure o ambiente

Copie `api/.env.example` para `api/.env` e `web/.env.example` para `web/.env`.

Em `api/.env`, defina `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` e `POSTGRES_PORT`. Use os mesmos valores em `DATABASE_URL`, substituindo os campos entre sinais de menor e maior.

```dotenv
DATABASE_URL="postgresql://<usuario>:<senha>@localhost:<porta>/<banco>?schema=public"
PORT=3000
CORS_ORIGIN="http://localhost:5173"
```

Defina também uma chave aleatória para `SECRET_KEY` e credenciais locais para `ADMIN_EMAIL` e `ADMIN_SENHA`. Mantenha os arquivos `.env` fora do Git.

Em `web/.env`, configure o endereço da API.

```dotenv
VITE_API_URL="http://localhost:3000"
```

### 2. Inicie o banco e a API

Em um terminal na raiz do repositório, execute os comandos abaixo. Aguarde o PostgreSQL ficar pronto antes de aplicar as migrações.

```bash
cd api
docker compose up -d
npm ci
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
npm run start:dev
```

### 3. Inicie a interface

Abra outro terminal na raiz do repositório.

```bash
cd web
npm ci
npm run dev
```

Acesse [localhost:5173](http://localhost:5173). Se o Vite usar outra porta, ajuste `CORS_ORIGIN` e reinicie a API.

</details>
