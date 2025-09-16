
const BookCard = ({ book, onUpdate, onDelete }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md flex justify-between items-center">
      <div>
        <h2 className="font-semibold text-lg">{book.title}</h2>
        <p className="text-gray-600">{book.author} — {book.genre}</p>
        <p className="text-sm text-gray-500">
          Status: {book.status} | Rating: {book.rating || "N/A"}
        </p>
        {book.notes && <p className="text-sm italic">Notes: {book.notes}</p>}
      </div>
      <div className="space-x-2">
        <button
          onClick={() => onUpdate(book.id, { ...book, status: "finished" })}
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          Mark Finished
        </button>
        <button
          onClick={() => onDelete(book.id)}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default BookCard;
