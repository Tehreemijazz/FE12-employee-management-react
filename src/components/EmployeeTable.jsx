function EmployeeTable({ employees, onEdit, onDelete, onToggleStatus }) {
  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Position</th>
          <th>Department</th>
          <th>Salary</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {employees.map((emp) => (
          <tr key={emp.id}>
            <td>{emp.id}</td>
            <td>{emp.name}</td>
            <td>{emp.email}</td>
            <td>{emp.position}</td>
            <td>{emp.department}</td>
            <td>${Number(emp.salary).toLocaleString()}</td>
            <td>
              <span className={`badge ${emp.status === "Active" ? "active" : "inactive"}`}>
                {emp.status}
              </span>
            </td>
            <td className="actions">
              <button onClick={() => onToggleStatus(emp)}>Toggle</button>
              <button onClick={() => onEdit(emp)}>Edit</button>
              <button className="danger" onClick={() => onDelete(emp)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default EmployeeTable;
