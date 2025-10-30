import React from "react";
import Header from "../components/Header";
import FilterBar from "../components/FilterBar";
import MovieList from "../components/MovieList";
import MovieForm from "../components/MovieForm";
import { useMovieState, useMovieDispatch } from "../contexts/MovieContext";

export default function MoviePage(){
  const state = useMovieState();
  const { addMovie } = useMovieDispatch();

  const handleAddClick = () => {
   
    dispatch({type:"OPEN_EDIT", payload: {}});
  };

  return (
    <div>
      <Header />
      <div className="page-body">
        <FilterBar />
        <MovieList />
      </div>
    </div>
  );
}
