import { DEPARTMENTS } from "../constants";

function SearchFilter({ search, department, onSearchChange, onDepartmentChange }) {
  return (
    <div className="toolbar">
      <input
        type="text"
        placeholder="Search by name, email or position..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <select value={department} onChange={(e) => onDepartmentChange(e.target.value)}>
        <option value="">All Departments</option>
        {DEPARTMENTS.map((dept) => (
          <option key={dept} value={dept}>
            {dept}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SearchFilter;
