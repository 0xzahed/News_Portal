import React from "react";

const Newscard = ({ article }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      business: "#3b82f6",
      entertainment: "#ec4899",
      general: "#8b5cf6",
      health: "#10b981",
      science: "#06b6d4",
      sports: "#f59e0b",
      technology: "#6366f1",
    };
    return colors[category] || "#6b7280";
  };

  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "block",
        backgroundColor: "white",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
        transition: "all 0.3s ease",
        textDecoration: "none",
        color: "inherit",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-8px)";
        e.currentTarget.style.boxShadow = "0 12px 24px rgba(0, 0, 0, 0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.1)";
      }}
    >
      {/* Cover Image */}
      <div
        style={{
          width: "100%",
          height: "200px",
          overflow: "hidden",
          backgroundColor: "#e5e7eb",
          position: "relative",
        }}
      >
        {article.urlToImage ? (
          <img
            src={article.urlToImage}
            alt={article.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
            onError={(e) => {
              e.target.style.display = "none";
              e.target.parentElement.innerHTML =
                '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#9ca3af;font-size:3rem;">📰</div>';
            }}
          />
        ) : (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
              color: "#9ca3af",
              fontSize: "3rem",
            }}
          >
            📰
          </div>
        )}

        {/* Category Badge */}
        {article.category && (
          <span
            style={{
              position: "absolute",
              top: "12px",
              right: "12px",
              backgroundColor: getCategoryColor(article.category),
              color: "white",
              padding: "0.4rem 0.8rem",
              borderRadius: "20px",
              fontSize: "0.75rem",
              fontWeight: "600",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
            }}
          >
            {article.category}
          </span>
        )}
      </div>

      {/* Card Content */}
      <div
        style={{
          padding: "1.25rem",
          flex: "1",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* News Channel Name */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            marginBottom: "0.75rem",
          }}
        >
          <span
            style={{
              fontSize: "0.875rem",
              color: "#6366f1",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              gap: "0.25rem",
            }}
          >
            📡 {article.source?.name || "Unknown Source"}
          </span>
        </div>

        {/* Title */}
        <h3
          style={{
            fontSize: "1.125rem",
            fontWeight: "700",
            color: "#1f2937",
            marginBottom: "0.75rem",
            lineHeight: "1.4",
            display: "-webkit-box",
            WebkitLineClamp: "2",
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {article.title}
        </h3>

        {/* Description */}
        <p
          style={{
            fontSize: "0.9rem",
            color: "#6b7280",
            lineHeight: "1.6",
            marginBottom: "1rem",
            flex: "1",
            display: "-webkit-box",
            WebkitLineClamp: "3",
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {article.description || "No description available."}
        </p>

        {/* Date */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "0.75rem",
            borderTop: "1px solid #e5e7eb",
          }}
        >
          <span
            style={{
              fontSize: "0.8rem",
              color: "#9ca3af",
              display: "flex",
              alignItems: "center",
              gap: "0.25rem",
            }}
          >
            🕒 {formatDate(article.publishedAt)}
          </span>
          <span
            style={{
              fontSize: "0.85rem",
              color: "#11dc8b",
              fontWeight: "600",
            }}
          >
            Read more →
          </span>
        </div>
      </div>
    </a>
  );
};

export default Newscard;
