import React, {useState} from "react";

const EmployeeForm = ({ onAddEmployee }) => {
  const [employeeData, setEmployeeData] = useState({
    name: '',
    role: '',
    contactEmail: '',
    department: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEmployeeData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate that all fields are filled
    if (!employeeData.name || !employeeData.role || !employeeData.contactEmail || !employeeData.department) {
      alert("All fields are required!");
      return;
    }

    // Create new employee object
    const newEmployee = {
      name: employeeData.name,
      role: employeeData.role,
      contactEmail: employeeData.contactEmail,
      department: employeeData.department
    };

    // Add employee to the list
    onAddEmployee(newEmployee);

    // Reset form
    setEmployeeData({
      name: '',
      role: '',
      contactEmail: '',
      department: ''
    });
  };

  return (
    <div className="layout-column justify-content-center align-items-center">
      <h3 className="">Add Employee</h3>
      <form onSubmit={handleSubmit}>
        <input
          className="mr-10"
          data-testid="name-input"
          type="text"
          name="name"
          placeholder="Name"
          value={employeeData.name}
          onChange={handleInputChange}
          aria-label="Employee Name"
        />
        <input
          className="mr-10"
          data-testid="role-input"
          type="text"
          name="role"
          placeholder="Role"
          value={employeeData.role}
          onChange={handleInputChange}
          aria-label="Employee Role"
        />
        <select
          className="mr-10"
          data-testid="department-select"
          name="department"
          value={employeeData.department}
          onChange={handleInputChange}
          aria-label="Employee Department"
        >
          <option value="" disabled>
            Select a Department
          </option>
          <option value="IT">IT</option>
          <option value="Design">Design</option>
          <option value="HR">HR</option>
        </select>
        <input
          type="email"
          data-testid="contact-input"
          name="contactEmail"
          placeholder="Contact"
          value={employeeData.contactEmail}
          onChange={handleInputChange}
          aria-label="Employee Contact"
        />
        <button data-testid="submit-button" type="submit">
          Add Employee
        </button>
      </form>
    </div>
  );
};

export default EmployeeForm;
