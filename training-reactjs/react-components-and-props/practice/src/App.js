  import React from 'react';
  import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
  import Home from './Pages/Home';
  import BookDetail from './Pages/BookDetail';
  import FormCreate from './Pages/FormCreate';
  import { BookProvider } from './hooks/BookContext';

  function App() {
    return (
      <BookProvider>
        <Router>
          <div style={{maxWidth: '800px',margin: '0 auto',padding: '20px',}}>
            <h1 style={{ textAlign: 'center', color: '#333' }}>My Book Library</h1>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/book/:id" element={<BookDetail />} />
              <Route path="/create" element={<FormCreate />} />
            </Routes>
          </div>
        </Router>
      </BookProvider>
    );
  }

  export default App;