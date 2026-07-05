export type Employee = {
  _id: string;
  employeeNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  city: string;
  department: string;
  jobTitle: string;
  jobLevel: string;
  manager: string;
  gender: string;
  status: 'active' | 'inactive';
  currency: string;
  salaryLocal: number;
  salaryUsd: number;
  startDate: string;
};

export type EmployeeListResponse = {
  employees: Employee[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type GroupSummary = {
  name: string;
  headcount: number;
  totalPayrollUsd: number;
  averageSalaryUsd: number;
};

export type CompensationSummary = {
  overall: {
    headcount: number;
    totalPayrollUsd: number;
    averageSalaryUsd: number;
    medianSalaryUsd: number;
    minSalaryUsd: number;
    maxSalaryUsd: number;
  };
  byCountry: GroupSummary[];
  byDepartment: GroupSummary[];
  byLevel: GroupSummary[];
  genderPayGap: Array<{ gender: string; headcount: number; averageSalaryUsd: number }>;
  salaryBands: Array<{ band: number | string; headcount: number }>;
};

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000/api';

export async function fetchEmployees(params: Record<string, string | number | undefined>) {
  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') {
      searchParams.set(key, String(value));
    }
  }

  return request<EmployeeListResponse>(`/employees?${searchParams.toString()}`);
}

export async function fetchCompensationSummary() {
  return request<CompensationSummary>('/employees/summary');
}

export async function updateEmployee(employeeId: string, payload: Partial<Employee>) {
  return request<Employee>(`/employees/${employeeId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, init);
  const body = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(body.message ?? 'Request failed');
  }

  return body as T;
}
