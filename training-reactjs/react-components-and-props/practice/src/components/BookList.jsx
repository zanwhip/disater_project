import React from 'react';
import BookItem from './BookItem';
import styles from './BookList.module.css';

function BookList({ books, toggleRead, deleteBook }) {
  if (books.length === 0) {
    return <p className={styles.noBooks}>No books in the library yet.</p>;
  }

  return (
    <div className={styles.list}>
      {books.map((book) => (
        <BookItem
          key={book.id}
          book={book}
          toggleRead={toggleRead}
          deleteBook={deleteBook}
        />
      ))}
    </div>
  );
}

export default BookList;