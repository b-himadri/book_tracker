import React from "react";
import BookCard from "./BookCard";

const BookList = ({ books, onUpdate, onDelete }) => {
  if (!books.length) return <p className="text-center text-gray-500">No books found.</p>;

  return (
    <div className="grid gap-4">
      {books.map((book) => (
        <BookCard key={book.id} book={book} onUpdate={onUpdate} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default BookList;
