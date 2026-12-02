import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useVlogs } from "../context/VlogContext";
import VlogModal from "../components/VlogModal";
import CreateVlogModal from "../components/CreateVlogModal";

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { vlogs, tags, deleteVlog } = useVlogs();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingVlog, setEditingVlog] = useState(null);
  const [activeVlogId, setActiveVlogId] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedTag, setSelectedTag] = useState("");

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [newName, setNewName] = useState(user?.nume || "");

  const currentUserId = user?.id || user?._id;

  const myVlogs = vlogs.filter((v) => {
    const isMine = currentUserId && String(v.authorId) === String(currentUserId);
    const matchesTag = !selectedTag || v.tags.includes(selectedTag);
    return isMine && matchesTag;
  });

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const res = await updateProfile(newName.trim());
    if (res.success) {
      setIsEditingProfile(false);
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-container-card">
        <div className="profile-top-section">
          <div className="profile-avatar-circle">📷</div>

          <div className="profile-user-details">
            {!isEditingProfile ? (
              <>
                <h2>{user?.nume || "Vlogger"}</h2>
                <div className="profile-stats-row">
                  <span>Subscribers : {user?.subscribers ?? 0}</span>
                  <button
                    className="profile-dark-btn"
                    onClick={() => {
                      setNewName(user?.nume || "");
                      setIsEditingProfile(true);
                    }}
                  >
                    Edit Profile
                  </button>
                </div>
              </>
            ) : (
              <form onSubmit={handleSaveProfile} className="edit-profile-form">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                />
                <button type="submit" className="profile-dark-btn">
                  Save
                </button>
                <button
                  type="button"
                  className="profile-dark-btn"
                  onClick={() => setIsEditingProfile(false)}
                >
                  Cancel
                </button>
              </form>
            )}
          </div>
        </div>

        <hr className="profile-divider" />

        <div className="profile-actions-bar">
          <button
            className="profile-dark-btn"
            onClick={() => setIsCreateOpen(true)}
          >
            Create Post
          </button>

          <h3>My Vlogs</h3>

          <div className="profile-filter-box">
            <button
              className="profile-dark-btn"
              onClick={() => setIsFilterOpen((prev) => !prev)}
            >
              ▼ Filters
            </button>

            {isFilterOpen && (
              <div className="filters-dropdown profile-filters-dropdown">
                <button
                  className={`filter-tag-chip ${selectedTag === "" ? "selected" : ""}`}
                  onClick={() => {
                    setSelectedTag("");
                    setIsFilterOpen(false);
                  }}
                >
                  Toate
                </button>
                {tags.map((t) => (
                  <button
                    key={t}
                    className={`filter-tag-chip ${selectedTag === t ? "selected" : ""}`}
                    onClick={() => {
                      setSelectedTag(t);
                      setIsFilterOpen(false);
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="profile-vlogs-grid">
          {myVlogs.map((vlog) => (
            <div key={vlog.id} className="profile-vlog-item">
              <div
                className="profile-thumb-card"
                onClick={() => setActiveVlogId(vlog.id)}
              >
                {vlog.thumbnail ? (
                  <img src={vlog.thumbnail} alt={vlog.title} />
                ) : (
                  <div className="vlog-thumb-gray" />
                )}
                <span className="thumb-play-icon dark">▷</span>
              </div>

              <div className="profile-vlog-footer">
                <div>
                  <h4 onClick={() => setActiveVlogId(vlog.id)}>{vlog.title}</h4>
                  <p className="profile-vlog-views">▶ {vlog.views}</p>
                </div>

                <div className="kebab-menu-wrapper">
                  <button
                    className="kebab-btn"
                    onClick={() =>
                      setOpenMenuId(openMenuId === vlog.id ? null : vlog.id)
                    }
                  >
                    ⋮
                  </button>

                  {openMenuId === vlog.id && (
                    <div className="kebab-dropdown">
                      <button
                        onClick={() => {
                          setEditingVlog(vlog);
                          setOpenMenuId(null);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        className="delete-opt"
                        onClick={async () => {
                          await deleteVlog(vlog.id);
                          setOpenMenuId(null);
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isCreateOpen && (
        <CreateVlogModal onClose={() => setIsCreateOpen(false)} />
      )}

      {editingVlog && (
        <CreateVlogModal
          editVlog={editingVlog}
          onClose={() => setEditingVlog(null)}
        />
      )}

      {activeVlogId && (
        <VlogModal
          vlogId={activeVlogId}
          onClose={() => setActiveVlogId(null)}
        />
      )}
    </div>
  );
}