import React, { useState, useEffect } from "react";
import { API_URL } from "../constants";

function UserSearch() {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [recentSearches, setRecentSearches] = useState(
    JSON.parse(localStorage.getItem("recentSearches")) || []
  );

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      if (!query.trim()) {
        setUsers([]);
        return;
      }
      setLoading(true);
      const url = `${API_URL}/users?name_like=${query}`;

      fetch(url)
        .then((response) => response.json())
        .then((data) => {
          setUsers(data);
          setLoading(false);
          if (query && !recentSearches.includes(query)) {
            const newSearches = [query, ...recentSearches.slice(0, 4)];
            setRecentSearches(newSearches);
            localStorage.setItem("recentSearches", JSON.stringify(newSearches));
          }
        })
        .catch(() => setLoading(false));
    }, 500);

    return () => clearTimeout(debounceTimer);
  }, [query, recentSearches]);

  return (
    <div
      style={{
        maxWidth: "550px",
        margin: "2rem auto",
        padding: "2rem",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#ffffff",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#333",
          marginBottom: "1.5rem",
        }}
      >
        User Search
      </h2>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search users by name..."
        style={{
          width: "95%",
          padding: "0.75rem 1rem",
          borderRadius: "8px",
          border: "1px solid #ccc",
          fontSize: "1rem",
          marginBottom: "1rem",
        }}
      />

      {loading && (
        <p
          style={{
            color: "#666",
            fontStyle: "italic",
            marginBottom: "1rem",
          }}
        >
          Loading...
        </p>
      )}

      {users.length > 0 && (
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            marginBottom: "2rem",
          }}
        >
          {users.map((user) => (
            <li
              key={user.id}
              style={{
                backgroundColor: "#f5f5f5",
                padding: "1rem",
                borderRadius: "8px",
                marginBottom: "0.75rem",
                lineHeight: "1.4",
              }}
            >
              <strong>{user.name}</strong> <br />
              <span style={{ color: "#555" }}>{user.email}</span>
            </li>
          ))}
        </ul>
      )}

      <div style={{ marginTop: "1rem" }}>
        <h4
          style={{
            color: "#444",
            marginBottom: "0.5rem",
          }}
        >
          Recent Searches
        </h4>

        {recentSearches.length === 0 ? (
          <p style={{ color: "#888" }}>No recent searches</p>
        ) : (
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              display: "flex",
              flexWrap: "wrap",
              gap: "0.5rem",
            }}
          >
            {recentSearches.map((search, index) => (
              <li
                key={index}
                onClick={() => setQuery(search)}
                style={{
                  backgroundColor: "#e0e0e0",
                  padding: "0.5rem 0.75rem",
                  borderRadius: "16px",
                  cursor: "pointer",
                  fontSize: "0.9rem",
                  color: "#333",
                  transition: "background-color 0.2s",
                }}
              >
                {search}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default UserSearch;