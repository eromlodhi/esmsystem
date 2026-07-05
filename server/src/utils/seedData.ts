import type { EmployeeInput } from '../validation/employeeSchemas.js';

const firstNames = ['Avery', 'Jordan', 'Taylor', 'Morgan', 'Riley', 'Casey', 'Jamie', 'Drew', 'Sam', 'Quinn'];
const lastNames = ['Patel', 'Chen', 'Garcia', 'Smith', 'Khan', 'Miller', 'Nguyen', 'Brown', 'Singh', 'Wilson'];
const managers = ['Priya Nair', 'Marcus Lee', 'Elena Cruz', 'Noah Stone', 'Fatima Ali', 'Grace Kim'];

const countryProfiles = [
  { country: 'United States', city: 'New York', currency: 'USD', usdToLocal: 1, salaryBase: 76000 },
  { country: 'Canada', city: 'Toronto', currency: 'CAD', usdToLocal: 1.35, salaryBase: 65000 },
  { country: 'United Kingdom', city: 'London', currency: 'GBP', usdToLocal: 0.79, salaryBase: 69000 },
  { country: 'Germany', city: 'Berlin', currency: 'EUR', usdToLocal: 0.92, salaryBase: 68000 },
  { country: 'India', city: 'Bengaluru', currency: 'INR', usdToLocal: 83.1, salaryBase: 31000 },
  { country: 'Singapore', city: 'Singapore', currency: 'SGD', usdToLocal: 1.34, salaryBase: 61000 },
  { country: 'Brazil', city: 'Sao Paulo', currency: 'BRL', usdToLocal: 5.48, salaryBase: 36000 },
  { country: 'Australia', city: 'Sydney', currency: 'AUD', usdToLocal: 1.49, salaryBase: 64000 }
] as const;

const departments = [
  { department: 'Engineering', titles: ['Software Engineer', 'Platform Engineer', 'Data Engineer'], salaryFactor: 1.28 },
  { department: 'Sales', titles: ['Account Executive', 'Sales Manager', 'Revenue Analyst'], salaryFactor: 1.1 },
  { department: 'Marketing', titles: ['Growth Marketer', 'Brand Manager', 'Content Strategist'], salaryFactor: 0.98 },
  { department: 'Finance', titles: ['Financial Analyst', 'Controller', 'FP&A Manager'], salaryFactor: 1.06 },
  { department: 'HR', titles: ['HR Partner', 'Recruiting Lead', 'People Ops Manager'], salaryFactor: 0.94 },
  { department: 'Operations', titles: ['Operations Manager', 'Program Manager', 'Vendor Manager'], salaryFactor: 1 },
  { department: 'Customer Success', titles: ['Customer Success Manager', 'Support Lead', 'Implementation Manager'], salaryFactor: 0.92 },
  { department: 'Legal', titles: ['Counsel', 'Compliance Manager', 'Contracts Manager'], salaryFactor: 1.18 }
] as const;

const levelProfiles = [
  { jobLevel: 'L1', factor: 0.72 },
  { jobLevel: 'L2', factor: 0.88 },
  { jobLevel: 'L3', factor: 1 },
  { jobLevel: 'L4', factor: 1.26 },
  { jobLevel: 'L5', factor: 1.58 },
  { jobLevel: 'L6', factor: 2.05 }
] as const;

const genders = ['female', 'male', 'non_binary', 'undisclosed'] as const;

function deterministicNoise(index: number) {
  const raw = Math.sin(index * 999 + 17) * 10000;
  return raw - Math.floor(raw);
}

export function generateEmployees(count = 10000): EmployeeInput[] {
  return Array.from({ length: count }, (_unused, index) => generateEmployee(index));
}

export function generateEmployee(index: number): EmployeeInput {
  const profile = countryProfiles[index % countryProfiles.length];
  const departmentProfile = departments[Math.floor(index / 3) % departments.length];
  const levelProfile = levelProfiles[Math.floor(index / 11) % levelProfiles.length];
  const firstName = firstNames[index % firstNames.length];
  const lastName = lastNames[Math.floor(index / firstNames.length) % lastNames.length];
  const sequence = String(index + 1).padStart(5, '0');
  const title = departmentProfile.titles[index % departmentProfile.titles.length];
  const noise = 0.92 + deterministicNoise(index) * 0.2;
  const salaryUsd = Math.round(profile.salaryBase * departmentProfile.salaryFactor * levelProfile.factor * noise);

  return {
    employeeNumber: `ACME-${sequence}`,
    firstName,
    lastName,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}.${sequence}@acme.example`,
    country: profile.country,
    city: profile.city,
    department: departmentProfile.department,
    jobTitle: title,
    jobLevel: levelProfile.jobLevel,
    manager: managers[index % managers.length],
    gender: genders[index % genders.length],
    status: index % 29 === 0 ? 'inactive' : 'active',
    currency: profile.currency,
    salaryLocal: Math.round(salaryUsd * profile.usdToLocal),
    salaryUsd,
    startDate: new Date(Date.UTC(2017 + (index % 8), index % 12, (index % 27) + 1))
  };
}
