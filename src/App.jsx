import { useState } from "react";
import Navbar from "./Components/Navbar";
import Newslist from "./Components/Newslist";

const API_KEY = "b1b3579c8555461cb7167948764a0ab1";

function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchNews = async (country) => {
    if (!country) return;

    setLoading(true);
    setError("");
    setArticles([]);

    try {
      const response = await fetch(
        `https://newsapi.org/v2/top-headlines?country=${country}&apiKey=${API_KEY}`,
      );

      const data = await response.json();

      if (data.status !== "ok") {
        throw new Error(data.message || "Failed to fetch news");
      }

      setArticles(data.articles || []);
    } catch (err) {
      setError(err.message || "Something went wrong while loading news.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f5f5f5" }}>
      <Navbar onCountryChange={fetchNews} />

      {loading && (
        <p style={{ textAlign: "center", marginTop: "20px" }}>
          Loading news...
        </p>
      )}

      {error && (
        <p style={{ textAlign: "center", color: "red", marginTop: "20px" }}>
          {error}
        </p>
      )}

      {!loading && !error && <Newslist articles={articles} />}
    </div>
  );
}

export default App;
