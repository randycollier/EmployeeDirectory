import React from "react";

const EmployeeFilter = ({ onSearchChange, onFilterChange, searchTerm, filterDepartment }) => {
  const handleSearchChange = (e) => {
    onSearchChange(e.target.value);
  };

  const handleFilterChange = (e) => {
    onFilterChange(e.target.value);
  };

  return (
    <div className="layout-column justify-content-center align-items-center">
      <h3>Filter Employees</h3>
      <div>
        <input
          type="text"
          data-testid="search-input"
          placeholder="Search by Role"
          aria-label="Search Employees by Role"
          className="mr-10"
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <select
          data-testid="filter-select"
          aria-label="Filter Employees by Department"
          value={filterDepartment}
          onChange={handleFilterChange}
        >
          <option value="" disabled>
            Select Department
          </option>
          <option value="">All Departments</option>
          <option value="IT">IT</option>
          <option value="Design">Design</option>
          <option value="HR">HR</option>
        </select>
      </div>
    </div>
  );
};

export default EmployeeFilter;
