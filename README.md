# Employee Salary Management System

ACME salary management software for HR managers responsible for 10,000 employees across multiple countries.

## Stack

- Backend: Node.js, Express, TypeScript, Zod, Mongoose
- Database: MongoDB
- Frontend: React, TypeScript, Vite, Material UI
- Tests: Vitest

## Features

- Browse employee salary records with pagination, search, sorting, and filters.
- Edit salary, department, job title, level, and status fields.
- View compensation analytics for total payroll, average salary, median salary, salary range, country payroll, department payroll, levels, gender pay indicators, and salary bands.
- Seed 10,000 deterministic employee records.
- Run fast deterministic unit tests for core compensation logic and seed generation.

## Project Structure

```text
client/   React salary management workspace
server/   Express API, Mongo models, seed script, tests
docs/     Requirements, architecture, AI usage, demo, deployment notes
```

## Setup

```bash
npm install
```

Copy `.env.example` to `.env` and update values if your MongoDB instance is not at `mongodb://localhost:27017/esmsystem`.

## Seed Data

Start MongoDB, then run:

```bash
npm run seed
```

By default this creates 10,000 employees. To seed a smaller dataset:

```bash
SEED_EMPLOYEE_COUNT=500 npm run seed
```

On Windows PowerShell:

```powershell
$env:SEED_EMPLOYEE_COUNT=500; npm run seed
```

## Run Locally

Terminal 1:

```bash
npm run dev:server
```

Terminal 2:

```bash
npm run dev:client
```

Open the Vite URL shown in the client terminal, usually `http://localhost:5173`.

## Test and Build

```bash
npm test
npm run build
```

## Assessment Artifacts

- [docs/requirements.md](docs/requirements.md)
- [docs/architecture.md](docs/architecture.md)
- [docs/ai-usage.md](docs/ai-usage.md)
- [docs/demo-script.md](docs/demo-script.md)
- [docs/deployment.md](docs/deployment.md)

## Notes

Authentication, authorization, audit logs, payroll execution, tax workflows, and live exchange-rate integrations are deliberately out of scope for this assessment build. See the requirements and architecture documents for reasoning and next steps.