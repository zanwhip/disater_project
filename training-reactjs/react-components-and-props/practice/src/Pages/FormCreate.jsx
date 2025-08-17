import React from 'react';
import { Link } from 'react-router-dom';
import BookForm from '../components/BookForm';
import { useBooks } from '../hooks/BookContext';

import styles from './FormCreate.module.css';

function FormCreate() {
  const { addBook } = useBooks();

  return (
    <div className={styles.container}>
      <h2>Add a New Book</h2>
      <BookForm addBook={addBook} />
      <Link to="/" className={styles.backLink}>Back to Home</Link>
    </div>
  );
}

export default FormCreate;