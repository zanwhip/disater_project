import React from 'react';
import { Link } from 'react-router-dom';
import BookList from '../components/BookList';
import { useBooks } from '../hooks/BookContext';
import styles from './Home.module.css';

function Home() {
  const { books, toggleRead, deleteBook } = useBooks();

  return (
    <div>
      <Link to="/create" className={styles.addLink}>Add New Book</Link>
      <BookList books={books} toggleRead={toggleRead} deleteBook={deleteBook} />
    </div>
  );
}

export default Home;