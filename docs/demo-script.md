# Demo Script

## Setup

1. Start MongoDB locally or provide a MongoDB Atlas URI.
2. Copy `.env.example` to `.env` and set `MONGODB_URI` if needed.
3. Run `npm install`.
4. Run `npm run seed` to generate 10,000 employees.
5. In one terminal, run `npm run dev:server`.
6. In another terminal, run `npm run dev:client` and open the Vite URL.

## Walkthrough

1. Open the Salary Management workspace.
2. Review headline metrics: active headcount, total payroll, average salary, median salary, and salary range.
3. Use payroll-by-country and payroll-by-department panels to answer where payroll spend is concentrated.
4. Filter the employee table by country, department, or level.
5. Search for an employee by name, email, employee number, or job title.
6. Edit a salary record and save the change.
7. Refresh the dashboard to show updated analytics.

## Suggested Video Demo Outline

- 20 seconds: explain the HR problem and product scope.
- 40 seconds: show dashboard analytics and question-answering workflows.
- 40 seconds: show filtering, pagination, and salary editing.
- 20 seconds: show tests, seed script, and architecture artifacts.
