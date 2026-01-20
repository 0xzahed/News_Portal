import React, { useState } from "react";
import { FaFilter, FaSearch } from "react-icons/fa";

const Filters = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    country: "",
    category: "",
    language: "",
    sources: "",
    startDate: "",
    endDate: "",
    search: "",
    page: 1,
    limit: 20,
  });

  const [showAdvanced, setShowAdvanced] = useState(false);

  const countries = [
    { code: "us", name: "United States" },
    { code: "gb", name: "United Kingdom" },
    { code: "ca", name: "Canada" },
    { code: "au", name: "Australia" },
    { code: "in", name: "India" },
    { code: "de", name: "Germany" },
    { code: "fr", name: "France" },
    { code: "jp", name: "Japan" },
    { code: "cn", name: "China" },
    { code: "ae", name: "UAE" },
    { code: "sa", name: "Saudi Arabia" },
    { code: "br", name: "Brazil" },
    { code: "mx", name: "Mexico" },
    { code: "it", name: "Italy" },
    { code: "ru", name: "Russia" },
  ];

  const categories = [
    { value: "business", label: "Business" },
    { value: "entertainment", label: "Entertainment" },
    { value: "general", label: "General" },
    { value: "health", label: "Health" },
    { value: "science", label: "Science" },
    { value: "sports", label: "Sports" },
    { value: "technology", label: "Technology" },
  ];

  const languages = [
    { code: "en", name: "English" },
    { code: "ar", name: "Arabic" },
    { code: "de", name: "German" },
    { code: "es", name: "Spanish" },
    { code: "fr", name: "French" },
    { code: "it", name: "Italian" },
    { code: "pt", name: "Portuguese" },
    { code: "ru", name: "Russian" },
    { code: "zh", name: "Chinese" },
    { code: "he", name: "Hebrew" },
    { code: "nl", name: "Dutch" },
    { code: "no", name: "Norwegian" },
    { code: "sv", name: "Swedish" },
    { code: "ud", name: "Urdu" },
  ];

  const sources = [
    "ABC News",
    "ABC News (AU)",
    "Al Jazeera English",
    "Associated Press",
    "BBC News",
    "BBC Sport",
    "Bloomberg",
    "Business Insider",
    "Buzzfeed",
    "CBC News",
    "CBS News",
    "CNN",
    "ESPN",
    "Fox News",
    "Google News",
    "Hacker News",
    "Independent",
    "NBC News",
    "Newsweek",
    "Reuters",
    "TechCrunch",
    "The Guardian",
    "The Huffington Post",
    "The New York Times",
    "The Verge",
    "The Wall Street Journal",
    "The Washington Post",
    "Time",
    "USA Today",
    "Wired",
  ];

  const handleChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleApply = () => {
    onFilterChange(filters);
  };

  const handleReset = () => {
    const resetFilters = {
      country: "",
      category: "",
      language: "",
      sources: "",
      startDate: "",
      endDate: "",
      search: "",
      page: 1,
      limit: 20,
    };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  return (
    <div className="bg-white shadow-md mb-6">
      <div className="max-w-7xl mx-auto px-8 py-4">
        {/* Quick Filters */}
        <div className="flex flex-wrap gap-4 items-center justify-center">
          <div className="flex-1 min-w-[250px] max-w-md">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search news..."
                value={filters.search}
                onChange={(e) => handleChange("search", e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleApply()}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          <select
            value={filters.country}
            onChange={(e) => handleChange("country", e.target.value)}
            className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 cursor-pointer"
          >
            <option value="">All Countries</option>
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={filters.category}
            onChange={(e) => handleChange("category", e.target.value)}
            className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 cursor-pointer"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>

          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center gap-2"
          >
            <FaFilter />
            {showAdvanced ? "Hide" : "More"}
          </button>

          <button
            onClick={handleApply}
            className="px-6 py-2.5 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-medium"
          >
            Apply
          </button>

          <button
            onClick={handleReset}
            className="px-4 py-2.5 bg-gray-500 hover:bg-gray-600 text-white rounded-lg"
          >
            Reset
          </button>
        </div>

        {/* Advanced Filters */}
        {showAdvanced && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Language
                </label>
                <select
                  value={filters.language}
                  onChange={(e) => handleChange("language", e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 cursor-pointer"
                >
                  <option value="">All Languages</option>
                  {languages.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Source
                </label>
                <select
                  value={filters.sources}
                  onChange={(e) => handleChange("sources", e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 cursor-pointer"
                >
                  <option value="">All Sources</option>
                  {sources.map((source) => (
                    <option key={source} value={source}>
                      {source}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  From Date
                </label>
                <input
                  type="date"
                  value={filters.startDate}
                  onChange={(e) => handleChange("startDate", e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  To Date
                </label>
                <input
                  type="date"
                  value={filters.endDate}
                  onChange={(e) => handleChange("endDate", e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Filters;
