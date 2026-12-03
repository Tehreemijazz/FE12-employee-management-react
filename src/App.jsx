import { useEffect, useState } from "react";
import axios from "axios";
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  patchEmployee,
  deleteEmployee,
} from "./api/employeeService";
import { PAGE_SIZE } from "./constants";
import SearchFilter from "./components/SearchFilter";
import EmployeeTable from "./components/EmployeeTable";
import EmployeeForm from "./components/EmployeeForm";
import Pagination from "./components/Pagination";

function App() {
  // ----- Data state -----
  const [employees, setEmployees] = useState([]);
  const [total, setTotal] = useState(0);

  // ----- UI state -----
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  // ----- Search, filter, pagination state -----
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [page, setPage] = useState(1);

  // Changing this number makes the list reload (used after create/edit/delete)
  const [refreshKey, setRefreshKey] = useState(0);

  const totalPages = Math.ceil(total / PAGE_SIZE);

  // ----- Fetch employees whenever page/search/filter changes -----
  useEffect(() => {
    // AbortController lets us cancel the request if the user types fast
    const controller = new AbortController();

    const loadEmployees = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await getEmployees({
          page,
          limit: PAGE_SIZE,
          search,
          department,
          signal: controller.signal,
        });

        setEmployees(result.data);
        setTotal(result.total);
      } catch (err) {
        if (axios.isCancel(err)) return; // cancelled on purpose, ignore
        setError(err.friendlyMessage || err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    loadEmployees();

    // Cleanup: cancel the old request before a new one starts
    return () => controller.abort();
  }, [page, search, department, refreshKey]);

  const reloadList = () => setRefreshKey((key) => key + 1);

  // ----- Search / filter handlers (go back to page 1) -----
  const handleSearchChange = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleDepartmentChange = (value) => {
    setDepartment(value);
    setPage(1);
  };

  // ----- Form handlers -----
  const openAddForm = () => {
    setEditingEmployee(null);
    setShowForm(true);
  };

  const openEditForm = (employee) => {
    setEditingEmployee(employee);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingEmployee(null);
  };

  // POST (create) or PUT (edit)
  const handleSave = async (formData) => {
    try {
      setSaving(true);
      setError("");

      if (editingEmployee) {
        await updateEmployee(editingEmployee.id, formData);
      } else {
        await createEmployee(formData);
        setPage(1); // newest employee appears on page 1
      }

      closeForm();
      reloadList();
    } catch (err) {
      setError(err.friendlyMessage || err.message);
    } finally {
      setSaving(false);
    }
  };

  // DELETE
  const handleDelete = async (employee) => {
    if (!window.confirm(`Delete ${employee.name}?`)) return;

    try {
      setError("");
      await deleteEmployee(employee.id);

      // If we deleted the last item on this page, go back one page
      if (employees.length === 1 && page > 1) {
        setPage(page - 1);
      } else {
        reloadList();
      }
    } catch (err) {
      setError(err.friendlyMessage || err.message);
    }
  };

  // PATCH (change only the status field)
  const handleToggleStatus = async (employee) => {
    try {
      setError("");
      const newStatus = employee.status === "Active" ? "Inactive" : "Active";
      await patchEmployee(employee.id, { status: newStatus });
      reloadList();
    } catch (err) {
      setError(err.friendlyMessage || err.message);
    }
  };

  // ----- What to show in the list area -----
  const renderList = () => {
    if (loading) {
      return <p className="loader">Loading employees...</p>;
    }

    if (error && employees.length === 0) {
      return null; // the error banner above already explains the problem
    }

    if (employees.length === 0) {
      return <p className="empty">No employees found.</p>;
    }

    return (
      <EmployeeTable
        employees={employees}
        onEdit={openEditForm}
        onDelete={handleDelete}
        onToggleStatus={handleToggleStatus}
      />
    );
  };

  return (
    <div className="container">
      <header>
        <h1>Employee Management</h1>
        <button onClick={openAddForm}>+ Add Employee</button>
      </header>

      {error && (
        <div className="error">
          <span>{error}</span>
          <button onClick={reloadList}>Retry</button>
        </div>
      )}

      {showForm && (
        <EmployeeForm
          employee={editingEmployee}
          saving={saving}
          onSubmit={handleSave}
          onCancel={closeForm}
        />
      )}

      <SearchFilter
        search={search}
        department={department}
        onSearchChange={handleSearchChange}
        onDepartmentChange={handleDepartmentChange}
      />

      {renderList()}

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}

export default App;
