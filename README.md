# Full Stack Open — Relational Databases (Part 13)

Blog application backend built with **Node.js**, **Express**, **PostgreSQL**, and **Sequelize**.

## Database Setup (Docker)

Start PostgreSQL locally on port `5432`:

```bash
docker compose up -d
```

Open a `psql` console session:

```bash
docker compose exec db psql -U postgres postgres
```

## Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

## Scripts

- `node cli.js` — Connects to PostgreSQL and prints all blogs to the console.
- `npm start` — Starts the Express API server (`node index.js`).
- `npm run dev` — Starts the server in watch mode (`nodemon index.js`).
- `npm run lint` — Runs ESLint across all JavaScript files.
