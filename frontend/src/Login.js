import React from "react";

function Login({ loginData, setLoginData, handleLogin, setPage, inputStyle, buttonStyle }) {
  return (
    <div>
      <h2>Login Page</h2>
      <input
        type="text"
        placeholder="Enter username"
        value={loginData.username}
        onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
        style={inputStyle}
      />
      <input
        type="password"
        placeholder="Enter password"
        value={loginData.password}
        onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
        style={inputStyle}
      />
      <button onClick={handleLogin} style={buttonStyle}>
        Login
      </button>
      <button onClick={() => setPage("register")} style={buttonStyle}>
        Go to Register
      </button>
    </div>
  );
}

export default Login;
