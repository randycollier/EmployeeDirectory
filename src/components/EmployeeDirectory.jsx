import React from "react";
import EmployeeList from "./EmployeeList";
import EmployeeForm from "./EmployeeForm";
import EmployeeFilter from "./EmployeeFilter";
import useEmployeeDirectory from "../hooks/useEmployeeDirectory";

const EmployeeDirectory = () => {
  const {
    searchTerm,
    filterDepartment,
    filteredEmployees,
    addEmployee,
    removeEmployee,
    updateSearchTerm,
    updateFilterDepartment,
  } = useEmployeeDirectory();

  return (
    <div className="layout-column justify-content-center align-items-center">
      <EmployeeForm onAddEmployee={addEmployee} />
      <EmployeeFilter 
        onSearchChange={updateSearchTerm}
        onFilterChange={updateFilterDepartment}
        searchTerm={searchTerm}
        filterDepartment={filterDepartment}
      />
      <EmployeeList 
        employeeList={filteredEmployees} 
        removeEmployee={removeEmployee} 
      />
    </div>
  );
};

export default EmployeeDirectory;
