import React from "react";

function Dashboard({
  loggedInUser,
  handleLogout,
  editId,
  setEditId,
  employeeData,
  setEmployeeData,
  handleAddEmployee,
  handleUpdateEmployee,
  employees,
  handleEditClick,
  handleDeleteEmployee,
  inputStyle,
  buttonStyle,
}) {
  return (
    <div>
      <h2>Employee Dashboard</h2>
      <p>Welcome, {loggedInUser}</p>
      <button onClick={handleLogout} style={buttonStyle}>
        Logout
      </button>

      <h3>Add / Update Employee</h3>
      <input
        type="text"
        placeholder="Employee ID for update"
        value={editId}
        onChange={(e) => setEditId(e.target.value)}
        style={inputStyle}
      />
      <input
        type="text"
        placeholder="Enter employee name"
        value={employeeData.name}
        onChange={(e) =>
          setEmployeeData({ ...employeeData, name: e.target.value })
        }
        style={inputStyle}
      />
      <input
        type="number"
        placeholder="Enter salary"
        value={employeeData.salary}
        onChange={(e) =>
          setEmployeeData({ ...employeeData, salary: e.target.value })
        }
        style={inputStyle}
      />
      <input
        type="text"
        placeholder="Enter department"
        value={employeeData.department}
        onChange={(e) =>
          setEmployeeData({ ...employeeData, department: e.target.value })
        }
        style={inputStyle}
      />
      <button onClick={handleAddEmployee} style={buttonStyle}>
        Add Employee
      </button>
      <button onClick={handleUpdateEmployee} style={buttonStyle}>
        Update Employee
      </button>

      <h3>Employee List</h3>
      {employees.length === 0 ? (
        <p>No employees found</p>
      ) : (
        <ul>
          {employees.map((employee) => (
            <li key={employee._id} style={{ marginBottom: "10px" }}>
              <div>ID: {employee._id}</div>
              <div>Name: {employee.name}</div>
              <div>Salary: {employee.salary}</div>
              <div>Department: {employee.department}</div>
              <button onClick={() => handleEditClick(employee)} style={buttonStyle}>
                Edit
              </button>
              <button
                onClick={() => handleDeleteEmployee(employee._id)}
                style={buttonStyle}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;
