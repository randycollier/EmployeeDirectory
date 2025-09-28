import { useState, useCallback } from 'react';

const useEmployeeDirectory = () => {
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("");

  const addEmployee = useCallback((newEmployee) => {
    setEmployees(prevEmployees => [...prevEmployees, newEmployee]);
  }, []);

  const removeEmployee = useCallback((email) => {
    setEmployees(prevEmployees => 
      prevEmployees.filter(employee => employee.contactEmail !== email)
    );
  }, []);

  const updateSearchTerm = useCallback((term) => {
    setSearchTerm(term);
  }, []);

  const updateFilterDepartment = useCallback((department) => {
    setFilterDepartment(department);
  }, []);

  // Filter employees based on search term and department
  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = employee.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = filterDepartment === "" || employee.department === filterDepartment;
    return matchesSearch && matchesDepartment;
  });

  return {
    employees,
    searchTerm,
    filterDepartment,
    filteredEmployees,
    addEmployee,
    removeEmployee,
    updateSearchTerm,
    updateFilterDepartment,
  };
};

export default useEmployeeDirectory;
