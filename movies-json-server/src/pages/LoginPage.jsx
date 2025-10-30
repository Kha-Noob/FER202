// src/pages/LoginPage.jsx
import React, { useState } from "react";
import { useAuthActions } from "../contexts/AuthContext";

export default function LoginPage(){
  const { login } = useAuthActions();
  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");
  const [err,setErr] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (login(username,password)) { /* success -> App will re-render */ }
    else setErr("Invalid username/password (admin/123 or user1/123)");
  };

  return (
    <div className="login-wrap">
      <form className="login-form" onSubmit={submit}>
        <h2>Sign in</h2>
        <input placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn">Login</button>
        {err && <p className="error">{err}</p>}
      </form>
    </div>
  );
}
