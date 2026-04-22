import React from "react";

function Register({
  registerData,
  setRegisterData,
  handleRegister,
  setPage,
  inputStyle,
  buttonStyle,
}) {
  return (
    <div>
      <h2>Register Page</h2>
      <input
        type="text"
        placeholder="Enter username"
        value={registerData.username}
        onChange={(e) =>
          setRegisterData({ ...registerData, username: e.target.value })
        }
        style={inputStyle}
      />
      <input
        type="password"
        placeholder="Enter password"
        value={registerData.password}
        onChange={(e) =>
          setRegisterData({ ...registerData, password: e.target.value })
        }
        style={inputStyle}
      />
      <button onClick={handleRegister} style={buttonStyle}>
        Register
      </button>
      <button onClick={() => setPage("login")} style={buttonStyle}>
        Go to Login
      </button>
    </div>
  );
}

export default Register;
