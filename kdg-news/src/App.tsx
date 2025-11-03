import React, { useEffect, useState } from "react";
import { fetchNews } from "./services/newsApi";
import NewsCard from "./components/NewsCard";
import Header from "./components/Header";
import Loader from "./components/Loader";
import Error from "./components/Error";

const App: React.FC = () => {
  const [articles, setArticles] = useState<any[]>([]);
  const [query, setQuery] = useState("最新ニュース");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetchNews(query, page);
        setArticles((prev) => [...prev, ...res]);
        setError(null);
      } catch {
        setError("ニュースを取得できませんでした。");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [query, page]);

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 300
      ) {
        setPage((p) => p + 1);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="app">
      <Header setQuery={setQuery} />
      <main className="news-container">
        {articles.map((a, i) => (
          <NewsCard key={i} article={a} />
        ))}
        {loading && <Loader />}
        {error && <Error message={error} />}
      </main>
    </div>
  );
};

export default App;
