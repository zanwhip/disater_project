import React from 'react';
import ThemeSwitcher from './ThemeSwitcher';

function Navbar() {
  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '10px 20px',
      backgroundColor: '#e2e8f0',
    }}>
      <h3>My App</h3>
      <ThemeSwitcher />
    </nav>
  );
}

export default Navbar;
