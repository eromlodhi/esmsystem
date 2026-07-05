# AI-Assisted Development Notes

## How AI Was Used

- Interpreted the assessment prompt and converted it into a scoped one-page requirements document before implementation.
- Proposed a pragmatic architecture for a 10,000-employee HR salary system using Node.js, React, TypeScript, and MongoDB.
- Generated the initial project structure, backend routes, data model, seed generator, frontend workspace, and tests.
- Used test/build feedback to revise the approach: the initial Mongo memory API test attempted to download a large MongoDB binary, so the core analytics logic was refactored into a pure deterministic service with fast unit tests.

## Quality Controls

- Kept business logic in testable services instead of hiding it in React components.
- Validated backend behavior with Vitest unit tests covering salary analytics and deterministic 10,000-record seeding.
- Ran full workspace production build after implementing the UI.
- Avoided external services in tests so the suite remains fast and deterministic.

## Representative Prompts

- Build end-to-end employee salary management software for an HR manager managing 10,000 employees across countries.
- Write a one-page requirements document first, including scope and deliberate omissions.
- Use Node.js, React, TypeScript, and MongoDB, with a seed script and meaningful tests.
- Maintain production-quality code, product framing, and incremental commits.
