// src/components/FilterBar.jsx
import React, { useState, useEffect } from "react";
import { useMovieState, useMovieDispatch } from "../contexts/MovieContext";

export default function FilterBar(){
  const { genres, filter } = useMovieState();
  const { dispatch } = useMovieDispatch();

  const [q, setQ] = useState(filter.search);
  const [g, setG] = useState(filter.genre);
  const [minD, setMinD] = useState(filter.minDuration);
  const [maxD, setMaxD] = useState(filter.maxDuration);
  const [sort, setSort] = useState(filter.sort);

  useEffect(() => {
    const t = setTimeout(() => {
      dispatch({type:"SET_FILTER", payload:{ search:q, genre:g, minDuration:minD, maxDuration:maxD, sort }});
    }, 300);
    return ()=>clearTimeout(t);
  }, [q,g,minD,maxD,sort,dispatch]);

  return (
    <div className="filterbar">
      <input placeholder="Search title..." value={q} onChange={e=>setQ(e.target.value)}/>
      <select value={g} onChange={e=>setG(e.target.value)}>
        <option value="">All genres</option>
        {genres.map(x=> <option key={x.id} value={x.id}>{x.name}</option>)}
      </select>
      <input type="number" placeholder="min" value={minD} onChange={e=>setMinD(e.target.value)}/>
      <input type="number" placeholder="max" value={maxD} onChange={e=>setMaxD(e.target.value)}/>
      <select value={sort} onChange={e=>setSort(e.target.value)}>
        <option value="">Sort</option>
        <option value="asc">Title A→Z</option>
        <option value="desc">Title Z→A</option>
        <option value="duration_desc">Duration ↓</option>
        <option value="duration_asc">Duration ↑</option>
      </select>
      <button className="btn" onClick={()=>dispatch({type:"SET_FILTER", payload:{search:"",genre:"",minDuration:"",maxDuration:"",sort:""}})}>Reset</button>
    </div>
  );
}
