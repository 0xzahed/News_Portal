import React, { useState } from "react";
import { FaNewspaper, FaGlobe } from "react-icons/fa";

const Navbar = ({ onCountryChange }) => {
  const [selectedCountry, setSelectedCountry] = useState("");

  const countries = [
    { code: "us", name: "United States" },
    { code: "gb", name: "United Kingdom" },
    { code: "ca", name: "Canada" },
    { code: "au", name: "Australia" },
    { code: "in", name: "India" },
    { code: "fr", name: "France" },
    { code: "de", name: "Germany" },
    { code: "jp", name: "Japan" },
    { code: "br", name: "Brazil" },
    { code: "mx", name: "Mexico" },
  ];

  const handleCountryChange = (e) => {
    const country = e.target.value;
    setSelectedCountry(country);
    onCountryChange(country);
  };

  return (
    <nav
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "1.5rem 2rem",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
        marginBottom: "2rem",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <h1
          style={{
            color: "white",
            margin: 0,
            fontSize: "1.8rem",
            fontWeight: "bold",
            display: "flex",
            alignItems: "center",
            gap: "0.6rem",
          }}
        >
          <FaNewspaper />
          Global News Portal
        </h1>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <label
            htmlFor="country-select"
            style={{
              color: "white",
              fontWeight: "500",
              fontSize: "0.95rem",
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
            }}
          >
            <FaGlobe />
            Select Country
          </label>

          <select
            id="country-select"
            value={selectedCountry}
            onChange={handleCountryChange}
            style={{
              padding: "0.6rem 1.2rem",
              fontSize: "1rem",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "white",
              color: "#333",
              cursor: "pointer",
              fontWeight: "500",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
              outline: "none",
              minWidth: "180px",
            }}
          >
            <option value="">Choose a country...</option>
            {countries.map((country) => (
              <option key={country.code} value={country.code}>
                {country.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
