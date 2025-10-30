const API_URL = "http://localhost:3001";

export const api = {
  getMovies: async () => {
    const r = await fetch(`${API_URL}/movies`);
    return r.ok ? r.json() : [];
  },
  getGenres: async () => {
    const r = await fetch(`${API_URL}/genres`);
    return r.ok ? r.json() : [];
  },
  addMovie: async (movie) => {
    const r = await fetch(`${API_URL}/movies`, {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(movie)
    });
    return r.json();
  },
  updateMovie: async (id, movie) => {
    const r = await fetch(`${API_URL}/movies/${id}`, {
      method: "PUT",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(movie)
    });
    return r.json();
  },
  deleteMovie: async (id) => {
    await fetch(`${API_URL}/movies/${id}`, { method: "DELETE" });
  }
};
