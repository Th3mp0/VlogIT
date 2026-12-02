import { useState, useEffect } from "react";
import { useVlogs } from "../context/VlogContext";

export default function VlogModal({ vlogId, onClose }) {
  const { vlogs, toggleLike, addComment, incrementViews } = useVlogs();
  const [commentText, setCommentText] = useState("");

  const vlog = vlogs.find((v) => v.id === vlogId);

  useEffect(() => {
    if (vlogId) {
      incrementViews(vlogId);
    }
  }, [vlogId]);

  if (!vlog) return null;

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    await addComment(vlog.id, commentText);
    setCommentText("");
  };

  const formattedDate = vlog.createdAt
    ? new Date(vlog.createdAt).toLocaleDateString("ro-RO")
    : "";

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="single-vlog-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close-x" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className="modal-video-player">
          {vlog.thumbnail ? (
            <img src={vlog.thumbnail} alt={vlog.title} />
          ) : (
            <div className="modal-video-placeholder" />
          )}
          <span className="modal-play-triangle">▷</span>
        </div>

        <div className="modal-title-row">
          <h2>{vlog.title}</h2>
          <button
            className={`modal-like-btn ${vlog.likedByUser ? "liked" : ""}`}
            onClick={() => toggleLike(vlog.id)}
          >
            <span className="like-diamond">♦</span>
            <span>{vlog.likes}</span>
          </button>
        </div>

        <div className="modal-meta-row">
          <span>{vlog.views} views</span>
          <span>{formattedDate}</span>
          <div className="modal-tags-inline">
            <span>Tags:</span>
            {vlog.tags.map((tag, i) => (
              <span key={i} className="tag-pill">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <p className="modal-description">{vlog.description}</p>

        <div className="modal-comments-section">
          <p className="comments-count">{vlog.comments.length} Comments</p>

          <form onSubmit={handleCommentSubmit} className="comment-input-form">
            <input
              type="text"
              placeholder="Leave a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
          </form>

          <div className="comments-list">
            {vlog.comments.map((c) => (
              <div key={c.id} className="comment-item">
                <strong>{c.author}:</strong> <span>{c.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}