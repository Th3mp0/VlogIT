import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useAuth } from "./AuthContext";

const VlogContext = createContext();
const API_URL = "http://localhost:5000/api/vlogs";

const DEFAULT_TAGS = ["React", "Node.js", "JavaScript", "Frontend", "Backend", "DevOps", "UI/UX"];

export const VlogProvider = ({ children }) => {
  const { user, token } = useAuth();
  const [rawVlogs, setRawVlogs] = useState([]);
  const [loadingVlogs, setLoadingVlogs] = useState(true);

  const normalizeVlog = useCallback(
    (vlog) => {
      const likesArray = Array.isArray(vlog.likes) ? vlog.likes : [];
      const currentUserId = user?.id || user?._id;

      return {
        ...vlog,
        id: vlog._id || vlog.id,
        authorId: vlog.author,
        likes: likesArray.length,
        likedByUser: currentUserId
          ? likesArray.some((id) => id.toString() === currentUserId.toString())
          : false,
        comments: (vlog.comments || []).map((c, index) => ({
          ...c,
          id: c._id || index,
          author: c.authorName || c.author,
        })),
      };
    },
    [user]
  );

  const fetchVlogs = useCallback(async (search = "", tags = []) => {
    try {
      setLoadingVlogs(true);
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (tags.length > 0) params.append("tags", tags.join(","));

      const query = params.toString() ? `?${params.toString()}` : "";
      const res = await fetch(`${API_URL}${query}`);
      if (res.ok) {
        const data = await res.json();
        setRawVlogs(data);
      }
    } catch (err) {
      console.error("Eroare la preluarea vlogurilor:", err);
    } finally {
      setLoadingVlogs(false);
    }
  }, []);

  useEffect(() => {
    fetchVlogs();
  }, [fetchVlogs]);

  const vlogs = rawVlogs.map(normalizeVlog);

  const mostLikedVlogs = [...vlogs]
    .sort((a, b) => b.likes - a.likes)
    .slice(0, 5);

  const allTags = Array.from(
    new Set([...DEFAULT_TAGS, ...vlogs.flatMap((v) => v.tags || [])])
  );

  const addVlog = async (vlogData) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(vlogData),
    });

    if (res.ok) {
      const created = await res.json();
      setRawVlogs((prev) => [created, ...prev]);
      return { success: true };
    }
    const err = await res.json();
    return { success: false, message: err.message };
  };

  const updateVlog = async (id, updatedData) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updatedData),
    });

    if (res.ok) {
      const updated = await res.json();
      setRawVlogs((prev) => prev.map((v) => (v._id === id ? updated : v)));
      return { success: true };
    }
    const err = await res.json();
    return { success: false, message: err.message };
  };

  const deleteVlog = async (id) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.ok) {
      setRawVlogs((prev) => prev.filter((v) => v._id !== id));
      return { success: true };
    }
    return { success: false };
  };

  const toggleLike = async (id) => {
    if (!token) return;
    const res = await fetch(`${API_URL}/${id}/like`, {
      method: "PATCH",
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.ok) {
      const updated = await res.json();
      setRawVlogs((prev) => prev.map((v) => (v._id === id ? updated : v)));
    }
  };

  const addComment = async (id, text) => {
    if (!token || !text.trim()) return;
    const res = await fetch(`${API_URL}/${id}/comments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ text }),
    });

    if (res.ok) {
      const updated = await res.json();
      setRawVlogs((prev) => prev.map((v) => (v._id === id ? updated : v)));
    }
  };

  const incrementViews = async (id) => {
    const res = await fetch(`${API_URL}/${id}/view`, { method: "PATCH" });
    if (res.ok) {
      const updated = await res.json();
      setRawVlogs((prev) => prev.map((v) => (v._id === id ? updated : v)));
    }
  };

  return (
    <VlogContext.Provider
      value={{
        vlogs,
        allVlogs: vlogs,
        mostLikedVlogs,
        popularVlogs: mostLikedVlogs,
        allTags,
        tags: allTags,
        availableTags: allTags,
        loadingVlogs,
        fetchVlogs,
        addVlog,
        createVlog: addVlog,
        updateVlog,
        editVlog: updateVlog,
        deleteVlog,
        toggleLike,
        likeVlog: toggleLike,
        addComment,
        incrementViews,
        incrementView: incrementViews,
      }}
    >
      {children}
    </VlogContext.Provider>
  );
};

export const useVlogs = () => useContext(VlogContext);