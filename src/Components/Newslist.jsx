import React from "react";
import Newscard from "./Newscard";

const Newslist = ({ articles = [], pagination, onPageChange }) => {
  if (!articles || articles.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-8 py-20 text-center">
        <h2 className="text-gray-600 text-3xl font-semibold mb-3">
          No News Found
        </h2>
        <p className="text-gray-400 text-lg">
          Use the filters above to search for news articles
        </p>
        <p className="text-gray-400 mt-2">
          Select a country, category, or enter a search term to get started
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {pagination?.total
            ? pagination.total.toLocaleString()
            : articles.length}{" "}
          Articles Found
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto rounded"></div>
      </div>

      {/* 3 Column Grid Layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "24px",
        }}
      >
        {articles.map((article, index) => (
          <Newscard key={article?._id || index} article={article} />
        ))}
      </div>

      {pagination?.totalPages > 1 && (
        <div className="mt-12 flex justify-center items-center gap-3">
          <button
            onClick={() => onPageChange?.(pagination.page - 1)}
            disabled={pagination.page === 1}
            className="px-6 py-3 bg-purple-500 text-white rounded-lg font-medium disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-purple-600 transition-all shadow-md hover:shadow-lg"
          >
            ← Previous
          </button>

          <div className="flex items-center gap-2">
            <span className="px-5 py-3 bg-white border-2 border-purple-500 text-purple-600 font-semibold rounded-lg shadow-sm">
              {pagination.page}
            </span>
            <span className="text-gray-500 font-medium">of</span>
            <span className="px-5 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg">
              {pagination.totalPages}
            </span>
          </div>

          <button
            onClick={() => onPageChange?.(pagination.page + 1)}
            disabled={pagination.page === pagination.totalPages}
            className="px-6 py-3 bg-purple-500 text-white rounded-lg font-medium disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-purple-600 transition-all shadow-md hover:shadow-lg"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

export default Newslist;
