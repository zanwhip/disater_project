import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useBooks } from '../hooks/BookContext';
import styles from './BookDetail.module.css';

function BookDetail() {
  const { books } = useBooks();
  const { id } = useParams();
  const book = books.find((b) => b.id === parseInt(id));

  if (!book || !book.title || !book.author) {
    return <p className={styles.notFound}>Book not found.</p>;
  }

  return (
    <div className={`${styles.detailContainer} ${book.isRead ? styles.read : styles.unread}`}>
      <h2>{book.title}</h2>
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Status:</strong> {book.isRead ? 'Read' : 'Unread'}</p>
      <Link to="/" className={styles.backLink}>Back to Home</Link>
    </div>
  );
}

export default BookDetail;