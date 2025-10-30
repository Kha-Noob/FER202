import React, { createContext, useContext, useState } from "react";

const AuthStateContext = createContext();
const AuthActionContext = createContext();

export const useAuthState = () => useContext(AuthStateContext);
export const useAuthActions = () => useContext(AuthActionContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (username, password) => {
    // gọi json-server /accounts?username=..&password=..
    // For simplicity: check hardcoded (or you can call API)
    if ((username === "admin" && password === "123") || (username === "user1" && password === "123")) {
      setUser({ username });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  return (
    <AuthStateContext.Provider value={{ user }}>
      <AuthActionContext.Provider value={{ login, logout }}>
        {children}
      </AuthActionContext.Provider>
    </AuthStateContext.Provider>
  );
};
