# Architecture and Trade-offs

## Product Shape

The product is a SaaS-ready HR salary workspace for one organization. The current implementation focuses on the highest-value HR workflows: finding salary records, updating compensation metadata, and answering compensation questions through dashboard metrics.

## System Design

```mermaid
flowchart LR
  HR[HR Manager] --> UI[React + Material UI]
  UI --> API[Express TypeScript API]
  API --> Mongo[(MongoDB)]
  API --> Analytics[Compensation analytics service]
  Seed[Deterministic seed script] --> Mongo
  Tests[Vitest unit tests] --> Analytics
```

## Backend

- Node.js, Express, TypeScript, Zod, and Mongoose.
- MongoDB stores employee salary records with indexes for search, country, department, job level, status, and salary.
- Zod schemas validate query parameters and mutation payloads at the API boundary.
- Salary analytics are implemented in a pure TypeScript service used by the API. This keeps the business logic deterministic and easy to test while still persisting source data in MongoDB.

## Frontend

- React, TypeScript, Vite, and Material UI.
- The first screen is the salary workspace, not a marketing page.
- The UI supports summary metrics, payroll breakdowns, search, filters, pagination, and salary record editing.

## Data Model

Each employee record includes identity, location, department, job title, job level, manager, gender, employment status, local salary, salary currency, normalized USD salary, and start date.

## Performance Considerations

- The target dataset is 10,000 employees, which is small enough for indexed Mongo queries and in-process analytics calculations.
- List endpoints paginate and limit results to at most 100 rows.
- Search and common filters are indexed.
- If the dataset grew to millions of rows, analytics should move to Mongo aggregation pipelines, materialized dashboard snapshots, or a warehouse-backed reporting layer.

## Deliberate Trade-offs

- No authentication or authorization in this assessment build. In production, every API route would sit behind HR role-based access control and audit logging.
- No live exchange-rate dependency. The seed stores local salary and normalized USD values so analytics remain deterministic.
- No historical compensation event ledger. Current-state management is implemented first; audit history would be the next production hardening step.
