import React from 'react';
import { Link } from 'react-router-dom';
import styles from './BookItem.module.css';

function BookItem({ book, toggleRead, deleteBook }) {
  return (
    <div className={`${styles.item} ${book.isRead ? styles.read : styles.unread}`}>
      <div>
        <h3>
          <Link to={`/book/${book.id}`} className={styles.titleLink}>
            {book.title}
          </Link>
        </h3>
        <p>Author: {book.author}</p>
        <p>Status: {book.isRead ? 'Read' : 'Unread'}</p>
      </div>
      <div className={styles.buttonContainer}>
        <button
          onClick={() => toggleRead(book.id)}
          className={styles.toggleButton}
        >
          {book.isRead ? 'Mark as Unread' : 'Mark as Read'}
        </button>
        <button
          onClick={() => deleteBook(book.id)}
          className={styles.deleteButton}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default BookItem;