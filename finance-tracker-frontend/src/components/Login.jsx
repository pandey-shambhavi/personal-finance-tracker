import { useState } from "react";
import api from "../api/api";

function Login({onLogin}) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async ()=>{
        const res = await api.post("/auth/login", { username, password });
        localStorage.setItem("username", username);
        onLogin(username);
    };

    return (
    <div className="auth-page">
      <div className="login-card">
        <h2>Welcome Back</h2>
        <p className="subtitle">Sign in to your Finance Tracker</p>
        <input placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
        <input placeholder="Password" type="password" onChange={(e) => setPassword(e.target.value)} />
        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}
export default Login;