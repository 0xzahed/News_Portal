import React, { useState } from "react";

const Newscard = ({ article }) => {
  const [imgError, setImgError] = useState(false);

  const formatDate = (dateString) => {
    if (!dateString) return "Unknown date";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      business: "#3b82f6",
      entertainment: "#ec4899",
      general: "#a855f7",
      health: "#10b981",
      science: "#06b6d4",
      sports: "#f59e0b",
      technology: "#6366f1",
    };
    return colors[category] || "#6b7280";
  };

  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        overflow: "hidden",
        border: "1px solid #e5e7eb",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "all 0.3s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
        e.currentTarget.style.transform = "translateY(-4px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <a
        href={article?.url || "#"}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          textDecoration: "none",
          color: "inherit",
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Image Section */}
        <div
          style={{
            position: "relative",
            height: "200px",
            width: "100%",
            backgroundColor: "#f3f4f6",
            overflow: "hidden",
          }}
        >
          {!imgError && article?.urlToImage ? (
            <img
              src={article.urlToImage}
              alt={article?.title || "News"}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transition: "transform 0.5s",
              }}
              onError={() => setImgError(true)}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            />
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#9ca3af",
                fontSize: "14px",
              }}
            >
              No Image Available
            </div>
          )}

          {/* Category Badge */}
          {article?.category && (
            <span
              style={{
                position: "absolute",
                top: "12px",
                right: "12px",
                backgroundColor: getCategoryColor(article.category),
                color: "white",
                padding: "4px 12px",
                borderRadius: "20px",
                fontSize: "11px",
                fontWeight: "bold",
                textTransform: "uppercase",
              }}
            >
              {article.category}
            </span>
          )}
        </div>

        {/* Content Section */}
        <div
          style={{
            padding: "16px",
            display: "flex",
            flexDirection: "column",
            flex: 1,
          }}
        >
          {/* Source & Date */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "12px",
              fontSize: "12px",
            }}
          >
            <span
              style={{
                fontWeight: "600",
                color: "#9333ea",
                backgroundColor: "#faf5ff",
                padding: "4px 8px",
                borderRadius: "4px",
              }}
            >
              {article?.source?.name || "Unknown"}
            </span>
            <span style={{ color: "#6b7280" }}>
              {formatDate(article?.publishedAt)}
            </span>
          </div>

          {/* Title */}
          <h3
            style={{
              fontSize: "16px",
              fontWeight: "bold",
              color: "#111827",
              marginBottom: "8px",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              lineHeight: "1.4",
            }}
          >
            {article?.title || "No title available"}
          </h3>

          {/* Description */}
          <p
            style={{
              fontSize: "14px",
              color: "#4b5563",
              marginBottom: "16px",
              flex: 1,
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              lineHeight: "1.5",
            }}
          >
            {article?.description || "No description available."}
          </p>

          {/* Read More Link */}
          <div style={{ paddingTop: "12px", borderTop: "1px solid #f3f4f6" }}>
            <span
              style={{ fontSize: "14px", fontWeight: "600", color: "#9333ea" }}
            >
              Read More →
            </span>
          </div>
        </div>
      </a>
    </div>
  );
};

export default Newscard;
