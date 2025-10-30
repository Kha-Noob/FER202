// src/contexts/MovieContext.jsx
import React, { createContext, useContext, useReducer, useCallback, useEffect } from "react";
import { movieReducer, initialMovieState } from "../reducers/MovieReducer";
import { api } from "../api/movieAPI";

const MovieStateContext = createContext();
const MovieDispatchContext = createContext();

export const useMovieState = () => useContext(MovieStateContext);
export const useMovieDispatch = () => useContext(MovieDispatchContext);

export const MovieProvider = ({ children }) => {
  const [state, dispatch] = useReducer(movieReducer, initialMovieState);

  const fetchMovies = useCallback(async () => {
    dispatch({type:"START_LOADING"});
    const movies = await api.getMovies();
    dispatch({type:"SET_MOVIES", payload: movies});
  }, []);

  const fetchGenres = useCallback(async () => {
    const genres = await api.getGenres();
    dispatch({type:"SET_GENRES", payload: genres});
  }, []);

  const addMovie = async (movie) => {
    await api.addMovie(movie);
    fetchMovies();
  };

  const updateMovie = async (id, movie) => {
    await api.updateMovie(id, movie);
    fetchMovies();
  };

  const deleteMovie = async (id) => {
    await api.deleteMovie(id);
    fetchMovies();
  };

  useEffect(() => { fetchMovies(); fetchGenres(); }, [fetchMovies, fetchGenres]);

  return (
    <MovieStateContext.Provider value={state}>
      <MovieDispatchContext.Provider value={{ dispatch, fetchMovies, addMovie, updateMovie, deleteMovie }}>
        {children}
      </MovieDispatchContext.Provider>
    </MovieStateContext.Provider>
  );
};
