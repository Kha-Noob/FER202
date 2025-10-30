import React, { useState } from "react";

export default function MovieForm({ initial = {}, onSave, onCancel, genres }){
  const [form, setForm] = useState({
    title: initial.title || "",
    description: initial.description || "",
    poster: initial.poster || "",
    genreId: initial.genreId || "",
    year: initial.year || "",
    country: initial.country || "",
    duration: initial.duration || ""
  });

  const handle = (name,v) => setForm(s=>({...s, [name]: v}));

  const submit = (e) => {
    e.preventDefault();
    // minimal validation
    if (!form.title) return alert("Title required");
    onSave({
      ...initial,
      ...form,
      genreId: Number(form.genreId),
      duration: Number(form.duration),
      year: Number(form.year)
    });
  };

  return (
    <form className="movie-form" onSubmit={submit}>
      <input placeholder="Title" value={form.title} onChange={e=>handle("title", e.target.value)} />
      <input placeholder="Poster URL or /posters/..." value={form.poster} onChange={e=>handle("poster", e.target.value)} />
      <select value={form.genreId} onChange={e=>handle("genreId", e.target.value)}>
        <option value="">Select genre</option>
        {genres.map(g=> <option key={g.id} value={g.id}>{g.name}</option>)}
      </select>
      <input placeholder="Year" type="number" value={form.year} onChange={e=>handle("year", e.target.value)} />
      <input placeholder="Duration (min)" type="number" value={form.duration} onChange={e=>handle("duration", e.target.value)} />
      <input placeholder="Country" value={form.country} onChange={e=>handle("country", e.target.value)} />
      <textarea placeholder="Description" value={form.description} onChange={e=>handle("description", e.target.value)} />
      <div style={{display:"flex",gap:8}}>
        <button className="btn" type="submit">Save</button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
