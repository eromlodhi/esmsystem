import { z } from 'zod';
import { countries, departments, employmentStatuses, genders, jobLevels } from '../models/Employee.js';

export const listEmployeesQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(25),
  search: z.string().trim().optional(),
  country: z.enum(countries).optional(),
  department: z.enum(departments).optional(),
  jobLevel: z.enum(jobLevels).optional(),
  status: z.enum(employmentStatuses).optional(),
  minSalaryUsd: z.coerce.number().nonnegative().optional(),
  maxSalaryUsd: z.coerce.number().nonnegative().optional(),
  sortBy: z.enum(['lastName', 'salaryUsd', 'department', 'country', 'jobLevel', 'updatedAt']).default('lastName'),
  sortDirection: z.enum(['asc', 'desc']).default('asc')
});

export const employeeInputSchema = z.object({
  employeeNumber: z.string().trim().min(3),
  firstName: z.string().trim().min(1),
  lastName: z.string().trim().min(1),
  email: z.string().trim().email(),
  country: z.enum(countries),
  city: z.string().trim().min(1),
  department: z.enum(departments),
  jobTitle: z.string().trim().min(1),
  jobLevel: z.enum(jobLevels),
  manager: z.string().trim().min(1),
  gender: z.enum(genders),
  status: z.enum(employmentStatuses).default('active'),
  currency: z.string().trim().length(3),
  salaryLocal: z.number().nonnegative(),
  salaryUsd: z.number().nonnegative(),
  startDate: z.coerce.date()
});

export const employeeUpdateSchema = employeeInputSchema.partial().omit({ employeeNumber: true, email: true });

export type ListEmployeesQuery = z.infer<typeof listEmployeesQuerySchema>;
export type EmployeeInput = z.infer<typeof employeeInputSchema>;
export type EmployeeUpdateInput = z.infer<typeof employeeUpdateSchema>;
