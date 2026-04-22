import React, { useEffect, useState } from "react";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";

function App() {
  const [page, setPage] = useState("login");
  const [loggedInUser, setLoggedInUser] = useState("");
  const [registerData, setRegisterData] = useState({
    username: "",
    password: "",
  });
  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });
  const [employeeData, setEmployeeData] = useState({
    name: "",
    salary: "",
    department: "",
  });
  const [editId, setEditId] = useState("");
  const [employees, setEmployees] = useState([]);

  const containerStyle = {
    maxWidth: "700px",
    margin: "20px auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  };

  const inputStyle = {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
    boxSizing: "border-box",
  };

  const buttonStyle = {
    padding: "8px 14px",
    marginRight: "10px",
    marginBottom: "10px",
    cursor: "pointer",
  };

  const fetchEmployees = async () => {
    try {
      const response = await fetch("http://localhost:3000/employees/get");
      const data = await response.json();
      setEmployees(data);
    } catch (error) {
      alert("Error fetching employees");
    }
  };

  useEffect(() => {
    if (page === "dashboard") {
      fetchEmployees();
    }
  }, [page]);

  const handleRegister = async () => {
    if (!registerData.username || !registerData.password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(registerData),
      });

      const data = await response.json();
      alert(data.message);

      if (data.success) {
        setRegisterData({ username: "", password: "" });
        setPage("login");
      }
    } catch (error) {
      alert("Error registering user");
    }
  };

  const handleLogin = async () => {
    if (!loginData.username || !loginData.password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      });

      const data = await response.json();

      if (data.success) {
        setLoggedInUser(loginData.username);
        setLoginData({ username: "", password: "" });
        setPage("dashboard");
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Error logging in");
    }
  };

  const handleAddEmployee = async () => {
    if (!employeeData.name || !employeeData.salary || !employeeData.department) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/employees/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(employeeData),
      });

      const data = await response.json();
      alert(data.message);
      setEmployeeData({ name: "", salary: "", department: "" });
      fetchEmployees();
    } catch (error) {
      alert("Error adding employee");
    }
  };

  const handleUpdateEmployee = async () => {
    if (!editId || !employeeData.name || !employeeData.salary || !employeeData.department) {
      alert("Please enter ID and all employee fields");
      return;
    }

    try {
      const response = await fetch(`http://localhost:3000/employees/update/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(employeeData),
      });

      const data = await response.json();
      alert(data.message);
      setEditId("");
      setEmployeeData({ name: "", salary: "", department: "" });
      fetchEmployees();
    } catch (error) {
      alert("Error updating employee");
    }
  };

  const handleDeleteEmployee = async (id) => {
    try {
      const response = await fetch(`http://localhost:3000/employees/delete/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();
      alert(data.message);
      fetchEmployees();
    } catch (error) {
      alert("Error deleting employee");
    }
  };

  const handleEditClick = (employee) => {
    setEditId(employee._id);
    setEmployeeData({
      name: employee.name,
      salary: employee.salary,
      department: employee.department,
    });
  };

  const handleLogout = () => {
    setLoggedInUser("");
    setEmployees([]);
    setEditId("");
    setEmployeeData({ name: "", salary: "", department: "" });
    setPage("login");
  };

  if (page === "register") {
    return (
      <div style={containerStyle}>
        <Register
          registerData={registerData}
          setRegisterData={setRegisterData}
          handleRegister={handleRegister}
          setPage={setPage}
          inputStyle={inputStyle}
          buttonStyle={buttonStyle}
        />
      </div>
    );
  }

  if (page === "dashboard") {
    return (
      <div style={containerStyle}>
        <Dashboard
          loggedInUser={loggedInUser}
          handleLogout={handleLogout}
          editId={editId}
          setEditId={setEditId}
          employeeData={employeeData}
          setEmployeeData={setEmployeeData}
          handleAddEmployee={handleAddEmployee}
          handleUpdateEmployee={handleUpdateEmployee}
          employees={employees}
          handleEditClick={handleEditClick}
          handleDeleteEmployee={handleDeleteEmployee}
          inputStyle={inputStyle}
          buttonStyle={buttonStyle}
        />
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <Login
        loginData={loginData}
        setLoginData={setLoginData}
        handleLogin={handleLogin}
        setPage={setPage}
        inputStyle={inputStyle}
        buttonStyle={buttonStyle}
      />
    </div>
  );
}

export default App;
