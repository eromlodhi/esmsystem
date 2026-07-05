import type { FilterQuery } from 'mongoose';
import { Employee, type EmployeeDocument } from '../models/Employee.js';
import { calculateCompensationSummary } from './analytics.js';
import type { EmployeeInput, EmployeeUpdateInput, ListEmployeesQuery } from '../validation/employeeSchemas.js';

function buildEmployeeFilter(query: ListEmployeesQuery): FilterQuery<EmployeeDocument> {
  const filter: FilterQuery<EmployeeDocument> = {};

  if (query.search) {
    filter.$text = { $search: query.search };
  }

  if (query.country) filter.country = query.country;
  if (query.department) filter.department = query.department;
  if (query.jobLevel) filter.jobLevel = query.jobLevel;
  if (query.status) filter.status = query.status;

  if (query.minSalaryUsd !== undefined || query.maxSalaryUsd !== undefined) {
    filter.salaryUsd = {};
    if (query.minSalaryUsd !== undefined) filter.salaryUsd.$gte = query.minSalaryUsd;
    if (query.maxSalaryUsd !== undefined) filter.salaryUsd.$lte = query.maxSalaryUsd;
  }

  return filter;
}

export async function listEmployees(query: ListEmployeesQuery) {
  const filter = buildEmployeeFilter(query);
  const skip = (query.page - 1) * query.limit;
  const sortDirection = query.sortDirection === 'asc' ? 1 : -1;

  const [employees, total] = await Promise.all([
    Employee.find(filter)
      .sort({ [query.sortBy]: sortDirection, _id: 1 })
      .skip(skip)
      .limit(query.limit)
      .lean(),
    Employee.countDocuments(filter)
  ]);

  return {
    employees,
    pagination: {
      page: query.page,
      limit: query.limit,
      total,
      totalPages: Math.ceil(total / query.limit)
    }
  };
}

export async function createEmployee(input: EmployeeInput) {
  return Employee.create(input);
}

export async function updateEmployee(employeeId: string, input: EmployeeUpdateInput) {
  return Employee.findByIdAndUpdate(employeeId, input, { new: true, runValidators: true }).lean();
}

export async function getEmployeeById(employeeId: string) {
  return Employee.findById(employeeId).lean();
}

export async function getCompensationSummary() {
  const employees = await Employee.find({ status: 'active' })
    .select('country department jobLevel gender salaryUsd')
    .lean();

  return calculateCompensationSummary(employees);
}
