import React from "react";

const EmployeeList = ({ employeeList, removeEmployee }) => {
  const handleRemoveEmployee = (email) => {
    removeEmployee(email);
  };

  if (!employeeList || employeeList.length === 0) {
    return <div>No Employees Added.</div>;
  }

  return (
    <div className="layout-column justify-content-center align-items-center">
      <h3>Employee List</h3>
      <ul data-testid="employee-list" className="employee-list pa-0 w-100">
        {employeeList.map((employee, index) => {
          const { name, role, department, contactEmail } = employee;
          return (
            <li
              className="employee-list-item pa-10 flex justify-content-between align-items-center"
              data-testid="employee-item"
              key={contactEmail}
            >
              <div className="employee-details">
                <strong>{name}</strong> - {role} ({department}) - {contactEmail}
              </div>
              <button 
                onClick={() => handleRemoveEmployee(contactEmail)} 
                className="remove-button" 
                data-testid="remove-button" 
                type="button"
              >
                Remove
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default EmployeeList;