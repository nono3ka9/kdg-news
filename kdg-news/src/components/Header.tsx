import React, { useState } from "react";
import ThemeToggle from "./ThemToggle";

interface Props {
  setQuery: (q: string) => void;
}

const categories = [
  "国内",
  "国際",
  "政治",
  "経済",
  "エンタメ",
  "スポーツ",
  "科学",
  "健康",
];

const Header: React.FC<Props> = ({ setQuery }) => {
  const [input, setInput] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery(input || "最新ニュース");
  };

  return (
    <header className="header">
      <h1 className="logo">📰 KDG NEWS</h1>
      <form onSubmit={handleSearch}>
        <input
          className="search"
          placeholder="ニュースを検索..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </form>
      <ThemeToggle />
      <nav className="categories">
        {categories.map((cat) => (
          <button key={cat} onClick={() => setQuery(cat)}>
            {cat}
          </button>
        ))}
      </nav>
    </header>
  );
};

export default Header;
