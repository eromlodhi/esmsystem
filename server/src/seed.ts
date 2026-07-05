import { connectDatabase, disconnectDatabase } from './db.js';
import { Employee } from './models/Employee.js';
import { generateEmployees } from './utils/seedData.js';

const employeeCount = Number(process.env.SEED_EMPLOYEE_COUNT ?? 10000);

await connectDatabase();
await Employee.deleteMany({});
await Employee.insertMany(generateEmployees(employeeCount), { ordered: false });
console.log(`Seeded ${employeeCount} employees`);
await disconnectDatabase();
