
const Filters = ({ filters, setFilters }) => {
  const handleChange = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  return (
    <div className="bg-white p-4 rounded-lg shadow-md flex flex-wrap gap-3 items-center">
      <select name="sort" value={filters.sort} onChange={handleChange} className="border p-2 rounded">
        <option value="">Sort By</option>
        <option value="title">Title</option>
        <option value="status">Status</option>
        <option value="rating">Rating</option>
      </select>

      <select name="status" value={filters.status} onChange={handleChange} className="border p-2 rounded">
        <option value="">All Status</option>
        <option value="to_read">To Read</option>
        <option value="reading">Reading</option>
        <option value="finished">Finished</option>
      </select>

      <input name="genre" value={filters.genre} onChange={handleChange} placeholder="Filter by genre" className="border p-2 rounded" />

      <input name="search" value={filters.search} onChange={handleChange} placeholder="Search title/author" className="border p-2 rounded flex-1" />
    </div>
  );
};

export default Filters;
