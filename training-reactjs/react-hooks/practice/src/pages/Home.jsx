import React from "react";
import { useNavigate } from "react-router-dom";

const hooks = [
  "useState",
  "useEffect",
  "useRef",
  "useLayoutEffect",
  "useCallback",
  "useMemo",
  "useReducer",
  "useContext",
  "useImperativeHandle",
];

function Home() {
  const navigate = useNavigate();

  const handleNavigate = (hookName) => {
    navigate(`/${hookName.toLowerCase()}`);
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "1rem",
        padding: "2rem",
      }}
    >
      {hooks.map((hook) => (
        <button
          key={hook}
          onClick={() => handleNavigate(hook)}
          style={{
            padding: "1rem",
            fontSize: "1rem",
            cursor: "pointer",
            backgroundColor: "#0999a9ff",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}
        >
          <p style={{ color: 'white', fontWeight: 600 }}>{hook.toUpperCase()} Practice</p>
        </button>
      ))}
    </div>
  );
}

export default Home;
