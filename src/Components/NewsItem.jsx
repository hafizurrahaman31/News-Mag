

export default function NewsItem({ title, description, src, url }) {
  const fallbackImg =
    "https://via.placeholder.com/400x250?text=No+Image+Available";

  return (
    <div className="card h-100 shadow-sm">
      <img
        src={src || fallbackImg}
        className="card-img-top"
        alt={title || "news image"}
        style={{
          objectFit: "cover",
          height: "200px",
          width: "100%",
        }}
      />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title">
          {title ? title.slice(0, 60) : "No title available"}
        </h5>

        <p className="card-text flex-grow-1">
          {description
            ? description.slice(0, 120)
            : "Description not available for this article."}
        </p>

        <a
          href={url || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary mt-auto"
        >
          Read More
        </a>
      </div>
    </div>
  );
}


