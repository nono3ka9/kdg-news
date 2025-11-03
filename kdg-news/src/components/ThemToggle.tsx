import React, { useEffect, useState } from "react";

const ThemeToggle: React.FC = () => {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.body.className = dark ? "dark" : "light";
  }, [dark]);

  return (
    <button onClick={() => setDark(!dark)} className="theme-toggle">
      {dark ? "☀️" : "🌙"}
    </button>
  );
};

export default ThemeToggle;
