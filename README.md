# Leave Management — web

React + TypeScript + Apollo Client frontend, built with Vite. Users sign up, log in, see their leave balance and history, and apply for leave against a 20-day quota.

| Page | Path |
| --- | --- |
| Sign up | `/signup` |
| Log in | `/login` |
| Dashboard (needs login) | `/` |

The app talks only to the [gateway](https://github.com/prateek48/leave-management-gateway) at `http://localhost:4000/graphql`; that URL is set in `src/api/client.ts`. The JWT is kept in `localStorage`. When it expires or the gateway rejects it, the app drops it and sends you to `/login`.

## Prerequisites

- Node.js 20 or newer
- The backend running: user-service, leave-service and the gateway (see below)

## Run

```bash
npm install
npm run dev
```

Open http://localhost:5173/signup.

## Other scripts

| Command | What it does |
| --- | --- |
| `npm run typecheck` | Type-checks the project without building it |
| `npm run build` | Type-checks, then builds a production bundle into `dist/` |

## Running the whole system

Start the pieces in this order. The gateway reads both subgraph schemas when it starts, so both services must be up before it.

| Order | Repo | Command | Port |
| --- | --- | --- | --- |
| 1 | [user-schema](https://github.com/prateek48/leave-management-user-schema) | `./gradlew publishToMavenLocal` | — |
| 2 | [user-service](https://github.com/prateek48/leave-management-user-service) | `./gradlew bootRun` | 8080, 9091 |
| 3 | [leave-service](https://github.com/prateek48/leave-management-leave-service) | `./gradlew bootRun` | 8081 |
| 4 | [gateway](https://github.com/prateek48/leave-management-gateway) | `npm start` | 4000 |
| 5 | **web** (this repo) | `npm run dev` | 5173 |

Prerequisites across the system: JDK 17, Node.js 20+, and a PostgreSQL database. user-service and leave-service need `DB_PASSWORD`. user-service and the gateway need the same `JWT_SECRET`. Each repo's README has the details.
