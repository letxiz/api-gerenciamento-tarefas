# API de Gerenciamento de Tarefas

Esta API REST foi desenvolvida para gerenciar o ciclo completo de tarefas de usuarios autenticados, oferecendo operacoes de cadastro, login e manipulacao de tarefas com controle de acesso por JWT. A aplicacao foi construida com foco em organizacao de codigo, separacao de responsabilidades e boas praticas de desenvolvimento backend, utilizando Node.js, Express e PostgreSQL.

O projeto apresenta uma base consistente para estudos e demonstracao de competencias em autenticacao, estruturacao de rotas, integracao com banco de dados relacional e protecao de recursos por usuario autenticado. Por isso, tambem se posiciona como uma implementacao adequada para portfólio academico e evolucao futura.

## Contexto academico

Este projeto foi desenvolvido como atividade academica no curso de desenvolvimento backend, com o objetivo de aplicar conceitos fundamentais da construcao de APIs RESTful, autenticacao com JWT, persistencia de dados em PostgreSQL e organizacao em camadas no ambiente Node.js.

## Objetivos do projeto

- Implementar uma API REST para gerenciamento de tarefas
- Aplicar autenticacao e autorizacao com JSON Web Token (JWT)
- Garantir isolamento dos dados por usuario autenticado
- Praticar integracao entre Node.js, Express e PostgreSQL
- Estruturar o projeto de forma clara, modular e escalavel
- Documentar a API para facilitar testes, manutencao e evolucao

## Stack

- Node.js
- Express
- PostgreSQL
- jsonwebtoken
- bcryptjs
- dotenv
- swagger-jsdoc
- swagger-ui-express

## Funcionalidades

- Cadastro de novos usuarios com validacao de dados obrigatorios
- Autenticacao de usuarios com emissao de token JWT
- CRUD completo de tarefas protegidas por autenticacao
- Restricao de acesso para que cada usuario visualize e manipule apenas as proprias tarefas
- Validacao basica de entrada para campos obrigatorios
- Documentacao interativa da API por meio do Swagger

## Requisitos

- Node.js instalado
- PostgreSQL em execucao
- Um banco de dados criado para a aplicacao

## Instalacao

```bash
npm install
```

## Variaveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
PORT=3000
JWT_SECRET=sua_chave_secreta
DB_HOST=localhost
DB_PORT=5432
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_DATABASE=nome_do_banco
```

## Banco de dados

Crie as tabelas abaixo no PostgreSQL:

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## Como rodar

```bash
npm start
```

O servidor sobe em `http://localhost:3000` por padrao.

## Rotas

### Publicas

| Metodo | Rota | Descricao |
|--------|------|-----------|
| POST | `/auth/register` | Cadastra um novo usuario |
| POST | `/auth/login` | Faz login e retorna um token JWT |

### Protegidas

Envie o cabecalho abaixo em todas as rotas de tarefas:

```http
Authorization: Bearer <token>
```

| Metodo | Rota | Descricao |
|--------|------|-----------|
| GET | `/tasks` | Lista as tarefas do usuario autenticado |
| GET | `/tasks/:id` | Busca uma tarefa especifica do usuario |
| POST | `/tasks` | Cria uma nova tarefa |
| PUT | `/tasks/:id` | Atualiza uma tarefa existente |
| DELETE | `/tasks/:id` | Remove uma tarefa |

## Exemplos de requisicao

### Cadastro

```http
POST /auth/register
Content-Type: application/json

{
  "name": "Joao Silva",
  "username": "joaosilva",
  "email": "joao@email.com",
  "password": "senha123"
}
```

Resposta de sucesso:

```json
{
  "id": 1,
  "name": "Joao Silva",
  "username": "joaosilva",
  "email": "joao@email.com"
}
```

### Login

```http
POST /auth/login
Content-Type: application/json

{
  "username": "joaosilva",
  "password": "senha123"
}
```

Resposta de sucesso:

```json
{
  "message": "Login bem-sucedido!",
  "token": "<jwt>",
  "user": {
    "id": 1,
    "username": "joaosilva"
  }
}
```

### Criar tarefa

```http
POST /tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Estudar Node.js",
  "description": "Revisar JWT e middlewares"
}
```

Exemplo de resposta:

```json
{
  "id": 1,
  "user_id": 1,
  "title": "Estudar Node.js",
  "description": "Revisar JWT e middlewares",
  "completed": false,
  "created_at": "2026-04-18T12:00:00.000Z"
}
```

### Atualizar tarefa

```http
PUT /tasks/1
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Estudar Node.js",
  "description": "Revisar autenticacao e rotas",
  "completed": true
}
```

## Respostas e validacoes importantes

- `POST /auth/register` exige `name`, `username`, `email` e `password`
- `POST /auth/login` exige `username` e `password`
- `POST /tasks` exige `title`
- `PUT /tasks/:id` exige `title`
- Rotas protegidas retornam erro se o token estiver ausente, mal formatado, invalido ou expirado
- Uma tarefa so pode ser lida, alterada ou removida pelo proprio dono

## Swagger

A documentacao interativa fica disponivel em:

```text
http://localhost:3000/api-docs
```

## Estrutura do projeto

```text
.
|- package.json
|- README.md
|- server.js
|- start.js
`- src/
   |- controllers/
   |  |- authController.js
   |  `- tasksController.js
   |- db/
   |  `- index.js
   |- middlewares/
   |  `- authMiddleware.js
   `- routes/
      |- authRoutes.js
      `- tasksRoutes.js
```
