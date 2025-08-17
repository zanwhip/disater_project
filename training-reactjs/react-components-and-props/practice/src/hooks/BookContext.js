import React, { createContext, useContext } from 'react';
import useBookManager from './useBookManager';

const BookContext = createContext();

export function BookProvider({ children }) {
  const bookManager = useBookManager();
  return (
    <BookContext.Provider value={bookManager}>
      {children}
    </BookContext.Provider>
  );
}

export function useBooks() {
  return useContext(BookContext);
}