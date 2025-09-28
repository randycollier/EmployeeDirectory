import React from "react";
import "./App.css";
import EmployeeDirectory from "./components/EmployeeDirectory";

const title = "Employee Directory";

const App = () => {
  return (
    <div className="App">
      <h1>{title}</h1>
      <EmployeeDirectory />
    </div>
  );
};

export default App;
