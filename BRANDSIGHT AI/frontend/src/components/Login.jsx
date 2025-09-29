import React, { useState } from "react";
import { loginUser, registerUser, loginWithGoogle, logoutUser } from "../auth";
import "./Login.css"; // import the CSS file

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Welcome Back</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="login-input"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="login-input"
        />

        <button onClick={() => loginUser(email, password)} className="login-btn">
          Login
        </button>
        <button onClick={() => registerUser(email, password)} className="register-btn">
          Register
        </button>

        <div className="divider">OR</div>

        <button onClick={loginWithGoogle} className="google-btn">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
            alt="Google Logo"
            className="google-logo"
          />
          Sign in with Google
        </button>

        <button onClick={logoutUser} className="logout-btn">
          Logout
        </button>
      </div>
    </div>
  );
}

export default Login;
