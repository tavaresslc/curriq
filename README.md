# Sobre

Este repositório contém uma aplicação fullstack (backend + frontend). O backend é construído com Fastify, Drizzle ORM e Postgres. E o frontend é uma aplicação React + Vite com TailwindCSS. O projeto inclui funcionalidades de autenticação, gerenciamento de perguntas e uso de embeddings/similaridade vetorial com Gemini e pgvector. A ideia é que com base em chunks de texto vindos de uma base de dados qualquer, o sistema consiga responder perguntas relacionadas.

# Como rodar o projeto

## Pré‑requisitos

| Ferramenta              | Versão recomendada |
| ----------------------- | ------------------ |
| Node.js                 | >= 18              |
| Docker + Docker Compose | Latest             |

---

## Estrutura do projeto

```
📁 projeto
 ├─ 📁 backend
 │   ├─ .env.example
 │   └─ package.json
 └─ 📁 frontend
     ├─ .env.example
     └─ package.json
```

---

## Configurar Banco PostgreSQL via Docker

Crie um arquivo `docker-compose.yml` na raiz do projeto:

```yaml
services:
    db:
        image: pgvector/pgvector:pg17
        environment:
            POSTGRES_USER: docker
            POSTGRES_PASSWORD: docker
            POSTGRES_DB: appdb
        ports:
            - "5432:5432"
        volumes:
            - ./docker/setup.sql:/docker-entrypoint-initdb.d/setup.sql
```

Subir banco:

```bash
docker compose up -d
```

Testar se subiu:

```bash
docker ps
```

---

## Backend

### Acessar pasta

```bash
cd backend
```

### Criar `.env`

```bash
cp .env.example .env
```

Edite e configure assim:

```
PORT=3000
CORS=http://localhost:5173
ADMIN_EMAIL=admin@email.com
ADMIN_NAME=Admin
NODE_ENV=development
DATABASE_URL=postgres://postgres:postgres@localhost:5432/appdb
GEMINI_API_KEY=SUA_CHAVE_GEMINI
JWT_SECRET=uma_senha_qualquer
```

### Instalar dependências

```bash
npm install
```

### Rodar migrations

```bash
npm run db:generate
npm run db:migrate
```

### (Opcional) Rodar seeds

```bash
npm run db:seed
```

### Rodar backend

```bash
npm run dev
```

Backend iniciará em:
[http://localhost:3000](http://localhost:3000)

---

## Frontend

### Acessar pasta

```bash
cd ../frontend
```

### Criar `.env`

```bash
cp .env.example .env
```

Edite e configure:

```
VITE_API_BASE_URL=http://localhost:3000
VITE_GOOGLE_CLIENT_ID=SEU_CLIENT_ID_GOOGLE
```

### Instalar dependências

```bash
npm install
```

### Rodar frontend

```bash
npm run dev
```

Frontend iniciará em:
[http://localhost:5173](http://localhost:5173)

---

## Fluxo completo de comandos

```bash
# Subir banco
docker compose up -d

# Backend
cd backend
npm install
cp .env.example .env
npm run db:generate
npm run db:migrate
npm run dev

# Frontend
cd ../frontend
npm install
cp .env.example .env
npm run dev
```

---

## Resetar banco (opcional)

```bash
docker compose down -v
docker compose up -d
```

---

## Pronto!

Projeto rodando com:

* Banco em Docker
* Backend Fastify + Drizzle + JWT
* Frontend React + Vite + Tailwind
