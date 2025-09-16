import { useEffect, useState } from "react";
import { getBooks, addBook, updateBook, deleteBook } from "../api";
import BookForm from "../components/BookForm";
import BookList from "../components/BookList";
import Filters from "../components/Filters";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [filters, setFilters] = useState({
    sort: "",
    status: "",
    genre: "",
    search: "",
  });

  const fetchBooks = async () => {
    const { data } = await getBooks(filters);
    setBooks(data);
  };

  useEffect(() => {
    fetchBooks();
  }, [filters]);

  const handleAddBook = async (book) => {
    await addBook(book);
    fetchBooks();
  };

  const handleUpdateBook = async (id, book) => {
    await updateBook(id, book);
    fetchBooks();
  };

  const handleDeleteBook = async (id) => {
    await deleteBook(id);
    fetchBooks();
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <BookForm onAdd={handleAddBook} />
      <Filters filters={filters} setFilters={setFilters} />
      <BookList
        books={books}
        onUpdate={handleUpdateBook}
        onDelete={handleDeleteBook}
      />
    </div>
  );
};

export default Home;
