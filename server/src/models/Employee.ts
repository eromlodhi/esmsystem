import { Schema, model, type InferSchemaType } from 'mongoose';

export const countries = ['United States', 'Canada', 'United Kingdom', 'Germany', 'India', 'Singapore', 'Brazil', 'Australia'] as const;
export const departments = ['Engineering', 'Sales', 'Marketing', 'Finance', 'HR', 'Operations', 'Customer Success', 'Legal'] as const;
export const jobLevels = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'] as const;
export const employmentStatuses = ['active', 'inactive'] as const;
export const genders = ['female', 'male', 'non_binary', 'undisclosed'] as const;

const employeeSchema = new Schema(
  {
    employeeNumber: { type: String, required: true, unique: true, index: true },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    country: { type: String, required: true, enum: countries, index: true },
    city: { type: String, required: true, trim: true },
    department: { type: String, required: true, enum: departments, index: true },
    jobTitle: { type: String, required: true, trim: true },
    jobLevel: { type: String, required: true, enum: jobLevels, index: true },
    manager: { type: String, required: true, trim: true },
    gender: { type: String, required: true, enum: genders, index: true },
    status: { type: String, required: true, enum: employmentStatuses, default: 'active', index: true },
    currency: { type: String, required: true, trim: true },
    salaryLocal: { type: Number, required: true, min: 0 },
    salaryUsd: { type: Number, required: true, min: 0, index: true },
    startDate: { type: Date, required: true }
  },
  { timestamps: true }
);

employeeSchema.index({ firstName: 'text', lastName: 'text', email: 'text', employeeNumber: 'text', jobTitle: 'text' });
employeeSchema.index({ country: 1, department: 1, jobLevel: 1, status: 1 });

export type EmployeeDocument = InferSchemaType<typeof employeeSchema>;
export const Employee = model('Employee', employeeSchema);
