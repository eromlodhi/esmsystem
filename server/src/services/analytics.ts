type CompensationEmployee = {
  country: string;
  department: string;
  jobLevel: string;
  gender: string;
  salaryUsd: number;
};

type GroupSummary = {
  name: string;
  headcount: number;
  totalPayrollUsd: number;
  averageSalaryUsd: number;
};

export function calculateCompensationSummary(employees: CompensationEmployee[]) {
  const salaries = employees.map((employee) => employee.salaryUsd).sort((left, right) => left - right);
  const totalPayrollUsd = roundCurrency(salaries.reduce((total, salary) => total + salary, 0));
  const headcount = employees.length;
  const averageSalaryUsd = headcount === 0 ? 0 : roundCurrency(totalPayrollUsd / headcount);

  return {
    overall: {
      headcount,
      totalPayrollUsd,
      averageSalaryUsd,
      medianSalaryUsd: calculateMedian(salaries),
      minSalaryUsd: salaries[0] ?? 0,
      maxSalaryUsd: salaries[salaries.length - 1] ?? 0
    },
    byCountry: groupCompensation(employees, 'country'),
    byDepartment: groupCompensation(employees, 'department'),
    byLevel: groupCompensation(employees, 'jobLevel'),
    genderPayGap: groupGenderPay(employees),
    salaryBands: calculateSalaryBands(employees)
  };
}

function calculateMedian(sortedSalaries: number[]) {
  if (sortedSalaries.length === 0) return 0;

  const midpoint = Math.floor(sortedSalaries.length / 2);
  if (sortedSalaries.length % 2 === 0) {
    return roundCurrency((sortedSalaries[midpoint - 1] + sortedSalaries[midpoint]) / 2);
  }

  return sortedSalaries[midpoint];
}

function groupCompensation(employees: CompensationEmployee[], field: 'country' | 'department' | 'jobLevel' | 'gender') {
  const groups = new Map<string, GroupSummary>();

  for (const employee of employees) {
    const key = employee[field];
    const existing = groups.get(key) ?? { name: key, headcount: 0, totalPayrollUsd: 0, averageSalaryUsd: 0 };
    existing.headcount += 1;
    existing.totalPayrollUsd += employee.salaryUsd;
    groups.set(key, existing);
  }

  return Array.from(groups.values())
    .map((group) => ({
      ...group,
      totalPayrollUsd: roundCurrency(group.totalPayrollUsd),
      averageSalaryUsd: roundCurrency(group.totalPayrollUsd / group.headcount)
    }))
    .sort((left, right) => right.totalPayrollUsd - left.totalPayrollUsd);
}

function groupGenderPay(employees: CompensationEmployee[]) {
  return groupCompensation(
    employees.filter((employee) => employee.gender === 'female' || employee.gender === 'male'),
    'gender'
  ).map((group) => ({ gender: group.name, headcount: group.headcount, averageSalaryUsd: group.averageSalaryUsd }));
}

function calculateSalaryBands(employees: CompensationEmployee[]) {
  const boundaries = [0, 50000, 75000, 100000, 150000, 200000, 300000, 500000];
  const bands = boundaries.slice(0, -1).map((boundary, index) => ({
    band: boundary,
    upperBound: boundaries[index + 1],
    headcount: 0
  }));
  const overflow = { band: '500000+', headcount: 0 };

  for (const employee of employees) {
    const band = bands.find((candidate) => employee.salaryUsd >= candidate.band && employee.salaryUsd < candidate.upperBound);
    if (band) {
      band.headcount += 1;
    } else {
      overflow.headcount += 1;
    }
  }

  return [...bands.map(({ band, headcount }) => ({ band, headcount })), overflow].filter((band) => band.headcount > 0);
}

function roundCurrency(value: number) {
  return Math.round(value * 100) / 100;
}
