import React from "react";
import Newscard from "./Newscard";

const Newslist = ({ articles }) => {
  if (!articles || articles.length === 0) {
    return (
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "3rem 2rem",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: "4rem",
            marginBottom: "1rem",
          }}
        >
          📰
        </div>
        <h2
          style={{
            color: "#6b7280",
            fontSize: "1.5rem",
            fontWeight: "500",
          }}
        >
          Select a country to view top headlines
        </h2>
        <p
          style={{
            color: "#9ca3af",
            marginTop: "0.5rem",
          }}
        >
          Choose from the dropdown menu above to get started
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "2rem",
      }}
    >
      <h2
        style={{
          fontSize: "2rem",
          fontWeight: "bold",
          color: "#1f2937",
          marginBottom: "1.5rem",
          textAlign: "center",
        }}
      >
        Top Headlines ({articles.length} articles)
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "1.5rem",
          marginTop: "2rem",
        }}
      >
        {articles.map((article, index) => (
          <Newscard key={index} article={article} />
        ))}
      </div>
    </div>
  );
};

export default Newslist;
