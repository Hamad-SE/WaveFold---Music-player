const categories = [
  { key: "all", label: "All Tracks" },
  { key: "lofi", label: "Lo-fi" },
  { key: "electronic", label: "Electronic" },
  { key: "acoustic", label: "Acoustic" },
  { key: "ambient", label: "Ambient" },
  { key: "rock", label: "Rock" },
  { key: "pop", label: "Pop" },
  { key: "jazz", label: "Jazz" },
];

export default function Sidebar({ search, onSearchChange, category, onCategoryChange }) {
  return (
    <aside className="sidebar">
      <div className="logo">
        <span className="logo-mark">◍</span>
        <span className="logo-text">Wavefold</span>
      </div>

      <div className="search-wrap">
        <input
          type="text"
          placeholder="Search title or artist…"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <nav className="categories">
        <p className="nav-label">Categories</p>
        {categories.map((c) => (
          <button
            key={c.key}
            className={`cat-btn ${category === c.key ? "active" : ""}`}
            onClick={() => onCategoryChange(c.key)}
          >
            {c.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        MERN Music Player &middot; Task 3
      </div>
    </aside>
  );
}
