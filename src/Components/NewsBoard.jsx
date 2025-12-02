import { useState, useEffect } from "react";
import NewsItem from "./NewsItem";

const PAGE_SIZE = 9;

export default function NewsBoard({ category }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [totalResults, setTotalResults] = useState(0);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const controller = new AbortController();

    const fetchNews = async () => {
      setLoading(true);
      setError("");

      try {
        const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&pageSize=${PAGE_SIZE}&page=${page}&apiKey=${import.meta.env.VITE_API_KEY}`;

        const res = await fetch(url, { signal: controller.signal });
        const data = await res.json();

        if (data.status === "error") {
          throw new Error(data.message);
        }

        // Debug: log API response info
        console.log("fetchNews response:", {
          page,
          status: data.status,
          totalResults: data.totalResults,
          articles: (data.articles || []).length,
        });

        setArticles(data.articles || []);
        setTotalResults(data.totalResults || 0);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to fetch news");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchNews();

    return () => controller.abort();
  }, [category, page]);

  // Reset page when category changes
  useEffect(() => {
    setPage(1);
  }, [category]);

  const maxPage = Math.max(1, Math.ceil(totalResults / PAGE_SIZE));

  const handlePrev = () => setPage((p) => Math.max(1, p - 1));
  const handleNext = () =>
    setPage((p) => {
      const next = Math.min(maxPage, p + 1);
      console.log("Next clicked: from", p, "to", next, "maxPage:", maxPage);
      return next;
    });

  return (
    <div className="container py-3">
      <h2 className="text-center mb-4">
        Latest <span className="badge bg-danger">News</span>
      </h2>

      {error && <div className="alert alert-danger text-center">{error}</div>}

      {/* Grid Layout */}
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
        {loading &&
          [...Array(PAGE_SIZE)].map((_, i) => (
            <div className="col" key={i}>
              <div className="card h-100">
                <div className="card-img-top bg-light" style={{ height: 200 }}></div>
                <div className="card-body">
                  <h5 className="placeholder-glow">
                    <span className="placeholder col-8"></span>
                  </h5>
                  <p className="placeholder-glow">
                    <span className="placeholder col-12"></span>
                    <span className="placeholder col-10 mt-2"></span>
                  </p>
                </div>
              </div>
            </div>
          ))}

        {!loading &&
          articles.map((news, index) => (
            <div className="col" key={news.url || index}>
              <NewsItem
                title={news.title}
                description={news.description}
                src={news.urlToImage}
                url={news.url}
              />
            </div>
          ))}

        {!loading && articles.length === 0 && !error && (
          <div className="col-12">
            <p className="text-center">No articles found.</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="d-flex justify-content-between align-items-center mt-4">
        <button
          className="btn btn-outline-primary"
          disabled={page === 1 || loading}
          onClick={handlePrev}
        >
          ← Prev
        </button>

        <span>Page {page} of {maxPage}</span>

        <button
          className="btn btn-primary"
          disabled={page >= maxPage || loading}
          onClick={handleNext}
        >
          Next →
        </button>
      </div>
    </div>
  );
}



