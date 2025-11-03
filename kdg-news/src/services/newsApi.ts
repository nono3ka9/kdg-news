const API_KEY = import.meta.env.VITE_GNEWS_API_KEY;
const BASE_URL = "https://gnews.io/api/v4/search";

export const fetchNews = async (query: string, page: number) => {
  const res = await fetch(
    `${BASE_URL}?q=${encodeURIComponent(
      query
    )}&lang=ja&country=jp&max=10&page=${page}&apikey=${API_KEY}`
  );
  const data = await res.json();
  return data.articles || [];
};
