// src/components/DarkModeToggle.js
import React, { useEffect, useState } from "react";

function DarkModeToggle() {
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    document.body.className = dark ? "dark" : "light";
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <button onClick={() => setDark(!dark)} style={{ marginBottom: "15px" }}>
      {dark ? "Dark Mode" : "Light Mode"}
    </button>
  );
}

export default DarkModeToggle;
