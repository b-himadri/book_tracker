import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000" }); // adjust if deployed

export const getBooks = (params = {}) => API.get("/books", { params });
export const getBook = (id) => API.get(`/books/${id}`);
export const addBook = (book) => API.post("/books", book);
export const updateBook = (id, book) => API.put(`/books/${id}`, book);
export const deleteBook = (id) => API.delete(`/books/${id}`);
