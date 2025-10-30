import React from "react";
import { AuthProvider, useAuthState } from "./contexts/AuthContext"; // AuthProvider already used in index.js
import { MovieProvider } from "./contexts/MovieContext";
import LoginPage from "./pages/LoginPage";
import MoviePage from "./pages/MoviePage";
import { useAuthState as useAuth } from "./contexts/AuthContext";

export default function App(){
  const { user } = useAuth();
  return (
    <MovieProvider>
      { user ? <MoviePage /> : <LoginPage /> }
    </MovieProvider>
  );
}
