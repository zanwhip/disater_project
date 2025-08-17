import { useState } from 'react';

function useBookManager() {
  const [books, setBooks] = useState([
    {
      id: 1,
      title: "Sách 1",
      author: "Tác giả 1",
      isRead: true,
    },
    {
      id: 2,
      title: "Sách 2",
      author: "Tác giả 2",
      isRead: true,
    },
    {
      id: 3,
      title: "Sách 3",
      author: "Tác giả 3",
      isRead: true,
    },
  ]);

  const addBook = (title, author) => {
    if (!title || !author || typeof title !== 'string' || typeof author !== 'string') {
      return;
    }
    const newBook = {
      id: Date.now(),
      title,
      author,
      isRead: false,
    };
    setBooks((prevBooks) => {
      const newBooks = [...prevBooks, newBook];
      return newBooks;
    });
  };

  const toggleRead = (id) => {
    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, isRead: !book.isRead } : book
      )
    );
  };

  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  return { books, addBook, toggleRead, deleteBook };
}

export default useBookManager;