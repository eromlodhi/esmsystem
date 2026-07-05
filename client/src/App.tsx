import { useEffect, useState, type FormEvent } from 'react';
import EditIcon from '@mui/icons-material/Edit';
import RefreshIcon from '@mui/icons-material/Refresh';
import SearchIcon from '@mui/icons-material/Search';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography
} from '@mui/material';
import { fetchCompensationSummary, fetchEmployees, updateEmployee, type CompensationSummary, type Employee, type GroupSummary } from './api';

const countries = ['United States', 'Canada', 'United Kingdom', 'Germany', 'India', 'Singapore', 'Brazil', 'Australia'];
const departments = ['Engineering', 'Sales', 'Marketing', 'Finance', 'HR', 'Operations', 'Customer Success', 'Legal'];
const levels = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'];

const currencyFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const numberFormatter = new Intl.NumberFormat('en-US');

type Filters = {
  search: string;
  country: string;
  department: string;
  jobLevel: string;
  status: string;
};

export default function App() {
  const [summary, setSummary] = useState<CompensationSummary | null>(null);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [filters, setFilters] = useState<Filters>({ search: '', country: '', department: '', jobLevel: '', status: 'active' });
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [saving, setSaving] = useState(false);

  async function loadData(nextPage = page, nextRowsPerPage = rowsPerPage) {
    setLoading(true);
    setError(null);
    try {
      const [summaryResponse, employeeResponse] = await Promise.all([
        fetchCompensationSummary(),
        fetchEmployees({
          ...filters,
          page: nextPage + 1,
          limit: nextRowsPerPage,
          sortBy: 'salaryUsd',
          sortDirection: 'desc'
        })
      ]);
      setSummary(summaryResponse);
      setEmployees(employeeResponse.employees);
      setTotalEmployees(employeeResponse.pagination.total);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Unable to load salary data');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadData();
  }, []);

  function updateFilter(field: keyof Filters, value: string) {
    setFilters((current) => ({ ...current, [field]: value }));
  }

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPage(0);
    void loadData(0, rowsPerPage);
  }

  async function saveEmployee() {
    if (!editingEmployee) return;

    setSaving(true);
    setError(null);
    try {
      await updateEmployee(editingEmployee._id, {
        salaryUsd: Number(editingEmployee.salaryUsd),
        salaryLocal: Number(editingEmployee.salaryLocal),
        jobTitle: editingEmployee.jobTitle,
        jobLevel: editingEmployee.jobLevel,
        department: editingEmployee.department,
        status: editingEmployee.status
      });
      setEditingEmployee(null);
      await loadData();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Unable to save employee');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Box className="app-shell">
      <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} gap={2} mb={3}>
        <Box>
          <Typography variant="overline" color="secondary" fontWeight={800}>ACME HR Operations</Typography>
          <Typography variant="h4">Salary Management</Typography>
          <Typography color="text.secondary">Manage compensation records and answer payroll questions across 10,000 employees.</Typography>
        </Box>
        <Button variant="contained" startIcon={<RefreshIcon />} onClick={() => void loadData()} disabled={loading}>Refresh</Button>
      </Stack>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <section className="metric-grid">
        <MetricCard label="Active headcount" value={summary ? numberFormatter.format(summary.overall.headcount) : '...'} />
        <MetricCard label="Total payroll" value={summary ? currencyFormatter.format(summary.overall.totalPayrollUsd) : '...'} />
        <MetricCard label="Average salary" value={summary ? currencyFormatter.format(summary.overall.averageSalaryUsd) : '...'} />
        <MetricCard label="Median salary" value={summary ? currencyFormatter.format(summary.overall.medianSalaryUsd) : '...'} />
        <MetricCard label="Salary range" value={summary ? `${currencyFormatter.format(summary.overall.minSalaryUsd)} - ${currencyFormatter.format(summary.overall.maxSalaryUsd)}` : '...'} />
      </section>

      <section className="breakdown-grid" style={{ marginTop: 16 }}>
        <BreakdownCard title="Payroll by country" rows={summary?.byCountry ?? []} />
        <BreakdownCard title="Payroll by department" rows={summary?.byDepartment ?? []} />
        <Card>
          <CardContent>
            <Typography variant="h6" mb={1}>Salary bands</Typography>
            {(summary?.salaryBands ?? []).map((band) => (
              <Stack key={String(band.band)} direction="row" justifyContent="space-between" alignItems="center" py={0.5}>
                <Typography color="text.secondary">{typeof band.band === 'number' ? `${currencyFormatter.format(band.band)}+` : band.band}</Typography>
                <Chip size="small" label={numberFormatter.format(band.headcount)} />
              </Stack>
            ))}
          </CardContent>
        </Card>
      </section>

      <Card sx={{ mt: 2 }}>
        <CardContent>
          <Box component="form" className="filter-grid" onSubmit={applyFilters}>
            <TextField label="Search people" value={filters.search} onChange={(event) => updateFilter('search', event.target.value)} size="small" />
            <FilterSelect label="Country" value={filters.country} options={countries} onChange={(value) => updateFilter('country', value)} />
            <FilterSelect label="Department" value={filters.department} options={departments} onChange={(value) => updateFilter('department', value)} />
            <FilterSelect label="Level" value={filters.jobLevel} options={levels} onChange={(value) => updateFilter('jobLevel', value)} />
            <Button type="submit" variant="contained" startIcon={<SearchIcon />} disabled={loading}>Apply</Button>
          </Box>
        </CardContent>
      </Card>

      <Card sx={{ mt: 2 }}>
        <CardContent>
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
            <Typography variant="h6">Employee salary records</Typography>
            <Chip label={`${numberFormatter.format(totalEmployees)} matches`} />
          </Stack>
          <div className="table-scroll">
            <Table size="small" aria-label="Employee salary records">
              <TableHead>
                <TableRow>
                  <TableCell>Employee</TableCell>
                  <TableCell>Location</TableCell>
                  <TableCell>Department</TableCell>
                  <TableCell>Level</TableCell>
                  <TableCell align="right">Salary USD</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {employees.map((employee) => (
                  <TableRow key={employee._id} hover>
                    <TableCell>
                      <Typography fontWeight={750}>{employee.firstName} {employee.lastName}</Typography>
                      <Typography variant="body2" color="text.secondary">{employee.employeeNumber} · {employee.jobTitle}</Typography>
                    </TableCell>
                    <TableCell>{employee.city}, {employee.country}</TableCell>
                    <TableCell>{employee.department}</TableCell>
                    <TableCell>{employee.jobLevel}</TableCell>
                    <TableCell align="right">{currencyFormatter.format(employee.salaryUsd)}</TableCell>
                    <TableCell><Chip size="small" color={employee.status === 'active' ? 'success' : 'default'} label={employee.status} /></TableCell>
                    <TableCell align="right">
                      <Button size="small" startIcon={<EditIcon />} onClick={() => setEditingEmployee(employee)}>Edit</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <TablePagination
            component="div"
            count={totalEmployees}
            page={page}
            rowsPerPage={rowsPerPage}
            rowsPerPageOptions={[10, 25, 50, 100]}
            onPageChange={(_event, nextPage) => {
              setPage(nextPage);
              void loadData(nextPage, rowsPerPage);
            }}
            onRowsPerPageChange={(event) => {
              const nextRowsPerPage = Number(event.target.value);
              setRowsPerPage(nextRowsPerPage);
              setPage(0);
              void loadData(0, nextRowsPerPage);
            }}
          />
        </CardContent>
      </Card>

      <Dialog open={Boolean(editingEmployee)} onClose={() => setEditingEmployee(null)} fullWidth maxWidth="sm">
        <DialogTitle>Edit salary record</DialogTitle>
        {editingEmployee && (
          <DialogContent>
            <Stack gap={2} pt={1}>
              <TextField label="Employee" value={`${editingEmployee.firstName} ${editingEmployee.lastName}`} disabled />
              <TextField label="Job title" value={editingEmployee.jobTitle} onChange={(event) => setEditingEmployee({ ...editingEmployee, jobTitle: event.target.value })} />
              <FilterSelect label="Department" value={editingEmployee.department} options={departments} onChange={(value) => setEditingEmployee({ ...editingEmployee, department: value })} />
              <FilterSelect label="Level" value={editingEmployee.jobLevel} options={levels} onChange={(value) => setEditingEmployee({ ...editingEmployee, jobLevel: value })} />
              <TextField label="Salary USD" type="number" value={editingEmployee.salaryUsd} onChange={(event) => setEditingEmployee({ ...editingEmployee, salaryUsd: Number(event.target.value) })} />
              <TextField label={`Salary ${editingEmployee.currency}`} type="number" value={editingEmployee.salaryLocal} onChange={(event) => setEditingEmployee({ ...editingEmployee, salaryLocal: Number(event.target.value) })} />
            </Stack>
          </DialogContent>
        )}
        <DialogActions>
          <Button onClick={() => setEditingEmployee(null)}>Cancel</Button>
          <Button variant="contained" onClick={() => void saveEmployee()} disabled={saving}>Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <CardContent>
        <Typography variant="body2" color="text.secondary">{label}</Typography>
        <Typography variant="h6">{value}</Typography>
      </CardContent>
    </Card>
  );
}

function BreakdownCard({ title, rows }: { title: string; rows: GroupSummary[] }) {
  const maxPayroll = Math.max(...rows.map((row) => row.totalPayrollUsd), 1);

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" mb={1}>{title}</Typography>
        {rows.slice(0, 8).map((row) => (
          <div className="bar-row" key={row.name}>
            <Typography noWrap>{row.name}</Typography>
            <div className="bar-track"><div className="bar-fill" style={{ width: `${Math.max(6, (row.totalPayrollUsd / maxPayroll) * 100)}%` }} /></div>
            <Typography align="right" color="text.secondary">{currencyFormatter.format(row.totalPayrollUsd)}</Typography>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function FilterSelect({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  const labelId = `${label.toLowerCase().replaceAll(' ', '-')}-label`;

  return (
    <FormControl size="small" fullWidth>
      <InputLabel id={labelId}>{label}</InputLabel>
      <Select labelId={labelId} label={label} value={value} onChange={(event) => onChange(event.target.value)}>
        <MenuItem value="">All</MenuItem>
        {options.map((option) => <MenuItem key={option} value={option}>{option}</MenuItem>)}
      </Select>
    </FormControl>
  );
}
