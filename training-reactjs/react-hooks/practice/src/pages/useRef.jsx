import React, { useState, useEffect, useRef } from 'react';

function UseRefPractice() {
  const [name, setName] = useState('');
  const prevName = useRef('');

  useEffect(() => {
    prevName.current = name;
  }, [name]);

  const styles = {
    container: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      background: 'linear-gradient(to right, #dbeafe, #bfdbfe)',
      fontFamily: 'Arial, sans-serif',
    },
    card: {
      backgroundColor: '#fff',
      padding: '30px 40px',
      borderRadius: '12px',
      boxShadow: '0 8px 20px rgba(0, 0, 0, 0.1)',
      width: '100%',
      maxWidth: '400px',
    },
    title: {
      marginBottom: '20px',
      color: '#2563eb',
      textAlign: 'center',
      fontSize: '24px',
    },
    input: {
      width: '100%',
      padding: '10px 12px',
      border: '1px solid #cbd5e1',
      borderRadius: '8px',
      fontSize: '16px',
      marginBottom: '20px',
      boxSizing: 'border-box',
      outline: 'none',
    },
    outputText: {
      margin: '8px 0',
      color: '#1e293b',
      fontSize: '16px',
    },
    label: {
      fontWeight: 'bold',
      color: '#2563eb',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>useRef Practice</h2>
        <input
          style={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />
        <div>
          <p style={styles.outputText}>
            <span style={styles.label}>Current:</span> {name}
          </p>
          <p style={styles.outputText}>
            <span style={styles.label}>Previous:</span> {prevName.current}
          </p>
        </div>
      </div>
    </div>
  );
}

export default UseRefPractice;
