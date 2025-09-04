import React, { useState } from "react";
import "./App.css";

function App() {
  const [originalUrl, setOriginalUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const shortenUrl = async () => {
    if (!originalUrl) return;

    setLoading(true);
    setError("");
    setShortUrl("");

    try {
      // Using shrtco.de free API (you can replace this with your own backend later)
      const response = await fetch(`https://api.shrtco.de/v2/shorten?url=${originalUrl}`);
      const data = await response.json();

      if (data.ok) {
        setShortUrl(data.result.full_short_link);
      } else {
        setError("Failed to shorten URL");
      }
    } catch (err) {
      setError("Error connecting to shortening service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>🔗 URL Shortener</h1>
      <input
        type="text"
        placeholder="Enter your long URL"
        value={originalUrl}
        onChange={(e) => setOriginalUrl(e.target.value)}
      />
      <button onClick={shortenUrl} disabled={loading}>
        {loading ? "Shortening..." : "Shorten"}
      </button>

      {shortUrl && (
        <div className="result">
          <p>Shortened URL:</p>
          <a href={shortUrl} target="_blank" rel="noopener noreferrer">
            {shortUrl}
          </a>
        </div>
      )}

      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default App;
