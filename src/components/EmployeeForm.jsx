import { useState } from "react";
import { DEPARTMENTS } from "../constants";

const emptyForm = {
  name: "",
  email: "",
  position: "",
  department: DEPARTMENTS[0],
  salary: "",
  status: "Active",
};

// Used for both creating (no employee prop) and editing (employee prop given)
function EmployeeForm({ employee, saving, onSubmit, onCancel }) {
  const [form, setForm] = useState(employee || emptyForm);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Enter a valid email";
    if (!form.position.trim()) newErrors.position = "Position is required";
    if (!form.salary || Number(form.salary) <= 0) newErrors.salary = "Enter a valid salary";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({ ...form, salary: Number(form.salary) });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{employee ? "Edit Employee" : "Add Employee"}</h2>

      <label>Name</label>
      <input name="name" value={form.name} onChange={handleChange} />
      {errors.name && <p className="field-error">{errors.name}</p>}

      <label>Email</label>
      <input name="email" value={form.email} onChange={handleChange} />
      {errors.email && <p className="field-error">{errors.email}</p>}

      <label>Position</label>
      <input name="position" value={form.position} onChange={handleChange} />
      {errors.position && <p className="field-error">{errors.position}</p>}

      <label>Department</label>
      <select name="department" value={form.department} onChange={handleChange}>
        {DEPARTMENTS.map((dept) => (
          <option key={dept} value={dept}>
            {dept}
          </option>
        ))}
      </select>

      <label>Salary</label>
      <input name="salary" type="number" value={form.salary} onChange={handleChange} />
      {errors.salary && <p className="field-error">{errors.salary}</p>}

      <label>Status</label>
      <select name="status" value={form.status} onChange={handleChange}>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>

      <div className="form-buttons">
        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Save"}
        </button>
        <button type="button" className="secondary" onClick={onCancel} disabled={saving}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default EmployeeForm;
