import React, { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <Main />
    </ThemeContext.Provider>
  );
}

function Main() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const isLight = theme === "light";

  return (
    <div
      style={{
        height: "100vh",
        backgroundColor: isLight ? "#f4f4f4" : "#222",
        color: isLight ? "#222" : "#fff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        transition: "0.3s",
      }}
    >
      <h1>{isLight ? "Light Mode" : "Dark Mode"}</h1>

      <p>Click the Button to change the Theme.</p>

      <button
        onClick={toggleTheme}
        style={{
          padding: "10px 20px",
          fontSize: "18px",
          border: "none",
          borderRadius: "8px",
          backgroundColor: isLight ? "black" : "white",
          color: isLight ? "white" : "black",
          cursor: "pointer",
          marginTop: "10px",
        }}
      >
        Click Me To Change
      </button>
    </div>
  );
}

export default App;


