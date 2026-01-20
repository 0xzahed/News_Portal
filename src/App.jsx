import { useState } from "react";
import Navbar from "./Components/Navbar";
import Newslist from "./Components/Newslist";
import Filters from "./Components/Filters";

const API_BASE_URL = "http://localhost:5000/api";
const NEWS_API_KEY = "b1b3579c8555461cb7167948764a0ab1";
const NEWS_API_URL = "https://newsapi.org/v2/top-headlines";

function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [pagination, setPagination] = useState(null);

  const fetchAndStoreInDatabase = async (filters) => {
    // First, fetch from NewsAPI and store in database
    const response = await fetch(`${API_BASE_URL}/news/fetch`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) throw new Error("Failed to fetch and store in database");
    const result = await response.json();

    if (!result.success) {
      throw new Error(result.message || "Failed to store data");
    }

    return result;
  };

  const fetchNewsFromBackend = async (filters) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach((key) => {
      if (filters[key]) {
        params.append(key, filters[key]);
      }
    });

    const response = await fetch(`${API_BASE_URL}/news?${params.toString()}`);
    if (!response.ok) throw new Error("Backend server not available");
    return await response.json();
  };

  const fetchNewsFromAPI = async (filters) => {
    const params = new URLSearchParams();

    if (filters.country) params.append("country", filters.country);
    if (filters.category) params.append("category", filters.category);
    if (filters.search) params.append("q", filters.search);
    params.append("pageSize", filters.limit || 20);
    params.append("page", filters.page || 1);
    params.append("apiKey", NEWS_API_KEY);

    const response = await fetch(`${NEWS_API_URL}?${params.toString()}`);
    const data = await response.json();

    if (data.status !== "ok") {
      throw new Error(data.message || "Failed to fetch news");
    }

    return {
      success: true,
      data: data.articles || [],
      pagination: {
        total: data.totalResults || 0,
        page: filters.page || 1,
        limit: filters.limit || 20,
        totalPages: Math.ceil((data.totalResults || 0) / (filters.limit || 20)),
      },
    };
  };

  const fetchNews = async (filters) => {
    if (!filters.country && !filters.category && !filters.search) {
      setArticles([]);
      setError("");
      return;
    }

    setLoading(true);
    setError("");

    try {
      let data;

      try {
        // First, fetch from NewsAPI and store in database
        await fetchAndStoreInDatabase(filters);

        // Then, get the stored data from backend
        data = await fetchNewsFromBackend(filters);
      } catch (backendError) {
        console.log("Backend not available, using NewsAPI directly");
        // Fallback to NewsAPI
        data = await fetchNewsFromAPI(filters);
      }

      if (data.success) {
        setArticles(data.data || []);
        setPagination(data.pagination);
      } else {
        throw new Error(data.message || "Failed to fetch news");
      }
    } catch (err) {
      setError(err.message || "Something went wrong while loading news.");
      setArticles([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <Filters onFilterChange={fetchNews} />

      {loading && (
        <div className="text-center mt-8">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
          <p className="mt-4 text-lg text-gray-600">Loading news...</p>
        </div>
      )}

      {error && (
        <div className="max-w-2xl mx-auto mt-8 p-6 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-center text-lg text-red-600">{error}</p>
        </div>
      )}

      {!loading && !error && (
        <Newslist
          articles={articles}
          pagination={pagination}
          onPageChange={(page) => fetchNews({ page })}
        />
      )}
    </div>
  );
}

export default App;
