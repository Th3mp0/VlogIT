import { useState } from "react";
import { useVlogs } from "../context/VlogContext";
import { useAuth } from "../context/AuthContext";

export default function CreateVlogModal({ onClose, editVlog = null }) {
  const { createVlog, updateVlog, tags } = useVlogs();
  const { user } = useAuth();

  const [title, setTitle] = useState(editVlog ? editVlog.title : "");
  const [description, setDescription] = useState(
    editVlog ? editVlog.description : ""
  );
  const [thumbnail, setThumbnail] = useState(
    editVlog ? editVlog.thumbnail : ""
  );
  const [selectedTags, setSelectedTags] = useState(
    editVlog ? editVlog.tags : ["IT"]
  );
  const [customTag, setCustomTag] = useState("");
  const [error, setError] = useState("");

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleAddCustomTag = () => {
    const clean = customTag.trim();
    if (clean && !selectedTags.includes(clean)) {
      setSelectedTags((prev) => [...prev, clean]);
    }
    setCustomTag("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!title.trim()) return;

    let res;
    if (editVlog) {
      res = await updateVlog(editVlog.id, {
        title: title.trim(),
        description: description.trim(),
        thumbnail: thumbnail.trim(),
        tags: selectedTags,
      });
    } else {
      res = await createVlog({
        authorId: user?.id || user?._id,
        authorName: user?.nume || "Vlogger",
        title: title.trim(),
        description: description.trim(),
        thumbnail: thumbnail.trim(),
        tags: selectedTags,
      });
    }

    if (res?.success) {
      onClose();
    } else {
      setError(res?.message || "Eroare la salvarea vlogului.");
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="single-vlog-modal create-vlog-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close-x" onClick={onClose}>
          ✕
        </button>
        <h2>{editVlog ? "Edit Post" : "Create Post"}</h2>
        {error && <p className="auth-error">{error}</p>}

        <form onSubmit={handleSubmit} className="create-vlog-form">
          <div className="create-vlog-grid">
            <div className="create-fields-col">
              <label>Titlu Vlog</label>
              <input
                type="text"
                placeholder="Ex: VLOG IT DE LA WORKSHOP"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />

              <label>Descriere</label>
              <textarea
                rows="4"
                placeholder="Scrie descrierea vlogului..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />

              <label>URL Imagine Thumbnail (optional)</label>
              <input
                type="text"
                placeholder="https://..."
                value={thumbnail}
                onChange={(e) => setThumbnail(e.target.value)}
              />
            </div>

            <div className="create-tags-col">
              <label>Selecteaza Tag-uri</label>
              <div className="filter-tags-list">
                {tags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className={`filter-tag-chip ${
                      selectedTags.includes(tag) ? "selected" : ""
                    }`}
                    onClick={() => toggleTag(tag)}
                  >
                    {tag} {selectedTags.includes(tag) ? "✓" : ""}
                  </button>
                ))}
              </div>

              <div className="custom-tag-row">
                <input
                  type="text"
                  placeholder="Tag nou..."
                  value={customTag}
                  onChange={(e) => setCustomTag(e.target.value)}
                />
                <button
                  type="button"
                  className="profile-dark-btn"
                  onClick={handleAddCustomTag}
                >
                  + Adauga
                </button>
              </div>
            </div>
          </div>

          <div className="create-modal-footer">
            <button type="submit" className="auth-submit-btn">
              {editVlog ? "Salveaza Modificarile" : "Posteaza Vlog"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}