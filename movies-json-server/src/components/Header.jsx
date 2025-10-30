import React from "react";
import { useAuthState, useAuthActions } from "../contexts/AuthContext";

export default function Header() {
  const { user } = useAuthState();
  const { logout } = useAuthActions();

  return (
    <header className="header">
      <h1 className="logo">🎬 Movie App</h1>
      <div className="header-right">
        {user && <span className="user">Hi, {user.username}</span>}
        {user && <button className="btn" onClick={logout}>Logout</button>}
      </div>
    </header>
  );
}
