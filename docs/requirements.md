# Employee Salary Management System - Requirements

## Goal

Build a web-based salary management system for ACME HR managers to manage salary records for 10,000 employees across multiple countries and quickly answer common compensation questions without relying on spreadsheets.

## Primary User

HR Manager responsible for reviewing, updating, and explaining employee salary data across countries, departments, job levels, and currencies.

## In Scope

- Employee salary directory with search, pagination, sorting, and filters for country, department, job level, employment status, and salary range.
- Salary record management: create employees, edit salary and role details, and deactivate employees without deleting historical context.
- Compensation analytics dashboard showing total payroll, average salary, median salary, headcount, salary bands, country breakdowns, department breakdowns, and gender pay gap indicators.
- Question-oriented API endpoints that support HR questions such as "Which countries have the highest payroll?" and "How does average salary compare by department or level?"
- Seed script that generates 10,000 deterministic employee records spanning countries, departments, levels, currencies, statuses, and realistic salary ranges.
- Production-oriented backend structure with validation, service boundaries, database indexes, and deterministic tests for core salary calculations and API behavior.
- React UI for HR workflows using reusable components and a component library.
- Documentation for architecture, setup, AI-assisted development notes, and trade-offs.

## Out of Scope

- Payroll execution, tax filing, bank integrations, and payslip generation. These are regulated workflows that require finance integrations and compliance review beyond this assessment.
- Authentication, authorization, SSO, and audit logs. They are critical for real production use, but this version focuses on the salary management and analytics domain; the architecture leaves room to add them at the API boundary.
- Multi-tenant billing and SaaS subscription management. The product is framed as SaaS-ready, but billing would distract from the HR salary workflow.
- Complex currency conversion with live exchange rates. The seed data stores salary currency and normalized USD estimates so analytics are coherent without an external dependency.
- Full historical compensation timelines. Current salary state and updated timestamps are included; deep version history is deferred to keep the core workflow shippable.

## Success Criteria

- HR can browse and update a dataset of 10,000 employees through the UI.
- HR can answer compensation questions using dashboard analytics without exporting to Excel.
- Backend tests run quickly and deterministically.
- The repository includes meaningful commits and artifacts that explain product and engineering decisions.
