// src/components/MovieList.jsx
import React, { useMemo, useState } from "react";
import { useMovieState, useMovieDispatch } from "../contexts/MovieContext";
import MovieForm from "./MovieForm";

function MovieCard({ m, genreName, onEdit, onDelete }){
  return (
    <div className="card">
      <div className="poster-wrap">
        <img src={m.poster || "/posters/placeholder.jpg"} alt={m.title} />
      </div>
      <div className="card-body">
        <h3>{m.title}</h3>
        <p className="meta">{m.year} • {genreName} • {m.duration} min</p>
        <p className="desc">{m.description}</p>
        <div className="card-actions">
          <button className="btn" onClick={()=>onEdit(m)}>Edit</button>
          <button className="btn btn-danger" onClick={()=>onDelete(m.id)}>Delete</button>
        </div>
      </div>
    </div>
  );
}

export default function MovieList(){
  const state = useMovieState();
  const { movies, genres, filter } = state;
  const { deleteMovie, updateMovie, addMovie, dispatch } = useMovieDispatch();
  const [editing, setEditing] = useState(null);

  // apply filter & sort
  const list = useMemo(() => {
    let arr = [...movies];
    if (filter.search) arr = arr.filter(x=> x.title.toLowerCase().includes(filter.search.toLowerCase()));
    if (filter.genre) arr = arr.filter(x=>String(x.genreId) === String(filter.genre));
    if (filter.minDuration) arr = arr.filter(x=> x.duration >= Number(filter.minDuration));
    if (filter.maxDuration) arr = arr.filter(x=> x.duration <= Number(filter.maxDuration));
    if (filter.sort === "asc") arr.sort((a,b)=> a.title.localeCompare(b.title));
    if (filter.sort === "desc") arr.sort((a,b)=> b.title.localeCompare(a.title));
    if (filter.sort === "duration_desc") arr.sort((a,b)=> b.duration - a.duration);
    if (filter.sort === "duration_asc") arr.sort((a,b)=> a.duration - b.duration);
    return arr;
  }, [movies, filter]);

  const handleSave = async (movie) => {
    if (movie.id) await updateMovie(movie.id, movie);
    else await addMovie(movie);
    setEditing(null);
  };

  return (
    <>
      <div className="grid">
        {list.map(m => {
          const genreName = genres.find(g=>g.id===m.genreId)?.name || "Unknown";
          return <MovieCard key={m.id} m={m} genreName={genreName} onEdit={setEditing} onDelete={deleteMovie} />;
        })}
      </div>

      {editing !== null && (
        <div className="modal">
          <div className="modal-inner">
            <h2>Edit movie</h2>
            <MovieForm initial={editing} onSave={handleSave} onCancel={()=>setEditing(null)} genres={genres} />
          </div>
        </div>
      )}
    </>
  );
}
