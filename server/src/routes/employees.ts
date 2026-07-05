import { Router } from 'express';
import { createEmployee, getCompensationSummary, getEmployeeById, listEmployees, updateEmployee } from '../services/employeeService.js';
import { employeeInputSchema, employeeUpdateSchema, listEmployeesQuerySchema } from '../validation/employeeSchemas.js';
import { sendError } from '../utils/http.js';

export const employeesRouter = Router();

employeesRouter.get('/', async (request, response) => {
  try {
    const query = listEmployeesQuerySchema.parse(request.query);
    const result = await listEmployees(query);
    response.json(result);
  } catch (error) {
    sendError(response, error);
  }
});

employeesRouter.post('/', async (request, response) => {
  try {
    const input = employeeInputSchema.parse(request.body);
    const employee = await createEmployee(input);
    response.status(201).json(employee);
  } catch (error) {
    sendError(response, error);
  }
});

employeesRouter.get('/summary', async (_request, response) => {
  try {
    response.json(await getCompensationSummary());
  } catch (error) {
    sendError(response, error);
  }
});

employeesRouter.get('/:id', async (request, response) => {
  try {
    const employee = await getEmployeeById(request.params.id);
    if (!employee) {
      return response.status(404).json({ message: 'Employee not found' });
    }
    response.json(employee);
  } catch (error) {
    sendError(response, error);
  }
});

employeesRouter.patch('/:id', async (request, response) => {
  try {
    const input = employeeUpdateSchema.parse(request.body);
    const employee = await updateEmployee(request.params.id, input);
    if (!employee) {
      return response.status(404).json({ message: 'Employee not found' });
    }
    response.json(employee);
  } catch (error) {
    sendError(response, error);
  }
});
