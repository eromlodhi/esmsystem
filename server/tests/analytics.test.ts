import { describe, expect, it } from 'vitest';
import { calculateCompensationSummary } from '../src/services/analytics.js';
import { generateEmployees } from '../src/utils/seedData.js';

describe('compensation analytics', () => {
  it('calculates overall salary metrics deterministically', () => {
    const employees = generateEmployees(12).filter((employee) => employee.status === 'active');
    const summary = calculateCompensationSummary(employees);

    expect(summary.overall.headcount).toBe(employees.length);
    expect(summary.overall.totalPayrollUsd).toBe(employees.reduce((total, employee) => total + employee.salaryUsd, 0));
    expect(summary.overall.averageSalaryUsd).toBeGreaterThan(0);
    expect(summary.overall.medianSalaryUsd).toBeGreaterThan(0);
    expect(summary.overall.maxSalaryUsd).toBeGreaterThanOrEqual(summary.overall.minSalaryUsd);
  });

  it('groups payroll by country, department, level, gender, and salary band', () => {
    const employees = generateEmployees(200).filter((employee) => employee.status === 'active');
    const summary = calculateCompensationSummary(employees);

    expect(summary.byCountry.length).toBe(8);
    expect(summary.byDepartment.length).toBe(8);
    expect(summary.byLevel.length).toBe(6);
    expect(summary.genderPayGap.map((group) => group.gender).sort()).toEqual(['female', 'male']);
    expect(summary.salaryBands.reduce((total, band) => total + band.headcount, 0)).toBe(employees.length);
  });

  it('generates the required 10,000 employee seed payload with stable identifiers', () => {
    const employees = generateEmployees(10000);

    expect(employees).toHaveLength(10000);
    expect(employees[0].employeeNumber).toBe('ACME-00001');
    expect(employees[9999].employeeNumber).toBe('ACME-10000');
    expect(new Set(employees.map((employee) => employee.email)).size).toBe(10000);
  });
});
