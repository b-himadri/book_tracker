import React, { useState } from "react";

const BookForm = ({ onAdd }) => {
  const [form, setForm] = useState({
    title: "",
    author: "",
    genre: "",
    status: "to_read",
    rating: "",
    notes: "",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(form);
    setForm({ title: "", author: "", genre: "", status: "to_read", rating: "", notes: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow-md space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className="border p-2 rounded" required />
        <input name="author" value={form.author} onChange={handleChange} placeholder="Author" className="border p-2 rounded" required />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <input name="genre" value={form.genre} onChange={handleChange} placeholder="Genre" className="border p-2 rounded" />
        <select name="status" value={form.status} onChange={handleChange} className="border p-2 rounded">
          <option value="to_read">To Read</option>
          <option value="reading">Reading</option>
          <option value="finished">Finished</option>
        </select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <input type="number" name="rating" value={form.rating} onChange={handleChange} placeholder="Rating (1-5)" className="border p-2 rounded" />
        <input name="notes" value={form.notes} onChange={handleChange} placeholder="Notes" className="border p-2 rounded" />
      </div>
      <button className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700">Add Book</button>
    </form>
  );
};

export default BookForm;
