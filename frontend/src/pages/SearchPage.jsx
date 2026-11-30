import { useState, useEffect } from "react";
import { useVlogs } from "../context/VlogContext";
import VlogModal from "../components/VlogModal";

export default function SearchPage() {
  const { vlogs, tags, mostLikedVlogs, toggleLike } = useVlogs();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);
  const [tagSearch, setTagSearch] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeVlogId, setActiveVlogId] = useState(null);

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 640);
  const [feedIndex, setFeedIndex] = useState(0);
  const [likedIndex, setLikedIndex] = useState(0);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 640);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleFilterTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
    setFeedIndex(0);
  };

  const filteredVlogs = vlogs.filter((vlog) => {
    const matchesQuery =
      vlog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vlog.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTags =
      selectedTags.length === 0 ||
      selectedTags.every((tag) => vlog.tags.includes(tag));

    return matchesQuery && matchesTags;
  });

  const visibleTags = tags.filter((t) =>
    t.toLowerCase().includes(tagSearch.toLowerCase())
  );

  const displayedFeedVlogs =
    isMobile && filteredVlogs.length > 0
      ? [filteredVlogs[feedIndex % filteredVlogs.length]]
      : filteredVlogs;

  const displayedMostLiked =
    isMobile && mostLikedVlogs.length > 0
      ? [mostLikedVlogs[likedIndex % mostLikedVlogs.length]]
      : mostLikedVlogs.slice(0, 3);

  const renderVlogCard = (vlog) => (
    <div key={vlog.id} className="feed-vlog-card">
      <div
        className="vlog-thumb-box"
        onClick={() => setActiveVlogId(vlog.id)}
      >
        {vlog.thumbnail ? (
          <img src={vlog.thumbnail} alt={vlog.title} />
        ) : (
          <div className="vlog-thumb-gray" />
        )}
        <span className="thumb-play-icon">▷</span>
      </div>

      <div className="vlog-card-header">
        <h3 onClick={() => setActiveVlogId(vlog.id)}>{vlog.title}</h3>
        <button
          className={`like-pill-btn ${vlog.likedByUser ? "liked" : ""}`}
          onClick={() => toggleLike(vlog.id)}
        >
          <span className="like-diamond">♦</span>
          <span>{vlog.likes}</span>
        </button>
      </div>

      <p className="vlog-views">▶ {vlog.views} views</p>

      <div className="vlog-tags-row">
        <span>Tags:</span>
        {vlog.tags.map((tag, idx) => (
          <span key={idx} className="tag-pill">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <div className="search-page">
      <div className="top-search-container">
        <div className="pill-search-bar">
          <input
            type="text"
            placeholder="Caută un vlog IT..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setFeedIndex(0);
            }}
          />
        </div>
      </div>

      <div className="feed-columns">
        <section className="vlogs-feed-panel">
          <h2 className="panel-title">VLOGURI IT</h2>

          <div className="filters-wrapper">
            <button
              className="filters-toggle-btn"
              onClick={() => setIsFilterOpen((prev) => !prev)}
            >
              ▼ Filters {selectedTags.length > 0 ? `(${selectedTags.length})` : ""}
            </button>

            {isFilterOpen && (
              <div className="filters-dropdown">
                <h4>Filtrează după tag-uri:</h4>
                <input
                  type="text"
                  className="tag-search-input"
                  placeholder="Caută tag..."
                  value={tagSearch}
                  onChange={(e) => setTagSearch(e.target.value)}
                />
                <div className="filter-tags-list">
                  {visibleTags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      className={`filter-tag-chip ${
                        selectedTags.includes(tag) ? "selected" : ""
                      }`}
                      onClick={() => toggleFilterTag(tag)}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
                {selectedTags.length > 0 && (
                  <button
                    type="button"
                    className="clear-filters-btn"
                    onClick={() => setSelectedTags([])}
                  >
                    Resetează filtrele
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="carousel-container">
            {isMobile && filteredVlogs.length > 1 && (
              <button
                className="carousel-arrow"
                onClick={() =>
                  setFeedIndex(
                    (prev) =>
                      (prev - 1 + filteredVlogs.length) % filteredVlogs.length
                  )
                }
              >
                ‹
              </button>
            )}

            <div className="feed-grid">
              {displayedFeedVlogs.length > 0 ? (
                displayedFeedVlogs.map(renderVlogCard)
              ) : (
                <p>Nu s-au găsit vloguri pentru filtrul selectat.</p>
              )}
            </div>

            {isMobile && filteredVlogs.length > 1 && (
              <button
                className="carousel-arrow"
                onClick={() =>
                  setFeedIndex((prev) => (prev + 1) % filteredVlogs.length)
                }
              >
                ›
              </button>
            )}
          </div>
        </section>

        <section className="most-liked-panel">
          <h2 className="panel-title">MOST LIKED</h2>

          <div className="carousel-container">
            {isMobile && mostLikedVlogs.length > 1 && (
              <button
                className="carousel-arrow"
                onClick={() =>
                  setLikedIndex(
                    (prev) =>
                      (prev - 1 + mostLikedVlogs.length) % mostLikedVlogs.length
                  )
                }
              >
                ‹
              </button>
            )}

            <div className="leaderboard-list">
              {displayedMostLiked.map(renderVlogCard)}
            </div>

            {isMobile && mostLikedVlogs.length > 1 && (
              <button
                className="carousel-arrow"
                onClick={() =>
                  setLikedIndex((prev) => (prev + 1) % mostLikedVlogs.length)
                }
              >
                ›
              </button>
            )}
          </div>
        </section>
      </div>

      {activeVlogId && (
        <VlogModal
          vlogId={activeVlogId}
          onClose={() => setActiveVlogId(null)}
        />
      )}
    </div>
  );
}