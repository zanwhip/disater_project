import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

function ThemeSwitcher() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

  return (
    <div
      onClick={toggleTheme}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '6px 10px',
        borderRadius: '9999px',
        backgroundColor: isDark ? '#444' : '#ddd',
        cursor: 'pointer',
        transition: 'background-color 0.3s',
        userSelect: 'none',
      }}
    >
      <span style={{ fontSize: '1.2rem' }}>
        {isDark ? '🌙' : '☀️'}
      </span>

      {/* Switch trượt */}
      <div
        style={{
          width: '40px',
          height: '20px',
          backgroundColor: isDark ? '#666' : '#bbb',
          borderRadius: '9999px',
          position: 'relative',
          transition: 'background-color 0.3s',
        }}
      >
        <div
          style={{
            width: '18px',
            height: '18px',
            backgroundColor: isDark ? '#fff' : '#000',
            borderRadius: '50%',
            position: 'absolute',
            top: '1px',
            left: isDark ? '20px' : '2px',
            transition: 'left 0.3s',
          }}
        />
      </div>
    </div>
  );
}

export default ThemeSwitcher;
