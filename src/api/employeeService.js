import api from "./axiosInstance";

// All API calls for employees live here (not inside components).

// GET - list employees with search, filter and pagination
export const getEmployees = async ({ page, limit, search, department, signal }) => {
  const response = await api.get("/employees", {
    params: {
      _page: page,
      _limit: limit,
      _sort: "id",
      _order: "desc",
      q: search || undefined,               // undefined params are skipped
      department: department || undefined,
    },
    signal, // lets us cancel the request with AbortController
  });

  return {
    data: response.data,
    // json-server sends the total number of records in this header
    total: Number(response.headers["x-total-count"]) || 0,
  };
};

// POST - create a new employee
export const createEmployee = async (employee) => {
  const response = await api.post("/employees", employee);
  return response.data;
};

// PUT - replace the whole employee record
export const updateEmployee = async (id, employee) => {
  const response = await api.put(`/employees/${id}`, employee);
  return response.data;
};

// PATCH - update only some fields (e.g. status)
export const patchEmployee = async (id, fields) => {
  const response = await api.patch(`/employees/${id}`, fields);
  return response.data;
};

// DELETE - remove an employee
export const deleteEmployee = async (id) => {
  await api.delete(`/employees/${id}`);
};
