import React, { useState } from 'react';

function DynamicForm() {
  const [fields, setFields] = useState([{ id: 1, value: '' }]);
  const [submittedData, setSubmittedData] = useState(null);

  const addField = () => {
    setFields([...fields, { id: fields.length + 1, value: '' }]);
  };

  const removeField = (id) => {
    setFields(fields.filter((field) => field.id !== id));
  };

  const updateField = (id, value) => {
    setFields(fields.map((field) => (field.id === id ? { ...field, value } : field)));
  };

  const handleSubmit = () => {
    setSubmittedData(JSON.stringify(fields.map((field) => field.value), null, 2));
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>UseState Practice</h2>

      {fields.map((field) => (
        <div key={field.id} style={styles.fieldRow}>
          <input
            type="text"
            value={field.value}
            onChange={(e) => updateField(field.id, e.target.value)}
            placeholder={`Field ${field.id}`}
            style={styles.input}
          />
          <button onClick={() => removeField(field.id)} style={styles.removeButton}>
            ✖
          </button>
        </div>
      ))}

      <div style={styles.buttonGroup}>
        <button onClick={addField} style={styles.button}>
           Add Field
        </button>
        <button onClick={handleSubmit} style={{ ...styles.button, backgroundColor: '#5C7AEA' }}>
           Submit
        </button>
      </div>

      {submittedData && (
        <pre style={styles.result}>
          {submittedData}
        </pre>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '500px',
    margin: '2rem auto',
    padding: '2rem',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    fontFamily: 'sans-serif',
  },
  title: {
    marginBottom: '1.5rem',
    textAlign: 'center',
    color: '#333',
  },
  fieldRow: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '1rem',
  },
  input: {
    flex: 1,
    padding: '0.5rem 1rem',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '1rem',
  },
  removeButton: {
    marginLeft: '0.5rem',
    backgroundColor: '#ff6b6b',
    color: 'white',
    border: 'none',
    padding: '0.5rem 0.75rem',
    borderRadius: '8px',
    cursor: 'pointer',
  },
  buttonGroup: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '1.5rem',
  },
  button: {
    flex: 1,
    padding: '0.75rem 1rem',
    margin: '0 0.5rem',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1rem',
    cursor: 'pointer',
  },
  result: {
    marginTop: '2rem',
    padding: '1rem',
    backgroundColor: '#f5f5f5',
    borderRadius: '8px',
    fontSize: '0.95rem',
    whiteSpace: 'pre-wrap',
  },
};

export default DynamicForm;
