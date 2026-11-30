import { createContext, useContext, useState, useEffect } from "react";
import { initialVlogs, availableTags } from "../data/mockData";

const VlogContext = createContext();

export function VlogProvider({ children }) {
  const [vlogs, setVlogs] = useState(() => {
    const saved = localStorage.getItem("vlog_it_vlogs");
    return saved ? JSON.parse(saved) : initialVlogs;
  });

  const [tags, setTags] = useState(availableTags);

  useEffect(() => {
    localStorage.setItem("vlog_it_vlogs", JSON.stringify(vlogs));
  }, [vlogs]);

  const toggleLike = (vlogId) => {
    setVlogs((prev) =>
      prev.map((v) => {
        if (v.id !== vlogId) return v;
        const alreadyLiked = v.likedByUser;
        return {
          ...v,
          likedByUser: !alreadyLiked,
          likes: alreadyLiked ? v.likes - 1 : v.likes + 1,
        };
      })
    );
  };
/*ayyyy merge nenorocirea asta :)) */
  const incrementViews = (vlogId) => {
    setVlogs((prev) =>
      prev.map((v) => (v.id === vlogId ? { ...v, views: v.views + 1 } : v))
    );
  };

  const addComment = (vlogId, authorName, text) => {
    if (!text.trim()) return;
    setVlogs((prev) =>
      prev.map((v) =>
        v.id === vlogId
          ? {
              ...v,
              comments: [
                ...v.comments,
                {
                  id: "c-" + Date.now(),
                  author: authorName || "Vizitator",
                  text: text.trim(),
                },
              ],
            }
          : v
      )
    );
  };

  const createVlog = (newVlogData) => {
    const newVlog = {
      id: String(Date.now()),
      authorId: newVlogData.authorId || "1",
      authorName: newVlogData.authorName || "xXxL0rDm4k3rxXx",
      title: newVlogData.title,
      description: newVlogData.description,
      thumbnail: newVlogData.thumbnail || "",
      views: 1,
      createdAt: "Just now",
      likes: 0,
      likedByUser: false,
      tags: newVlogData.tags || ["IT"],
      comments: [],
    };

    newVlog.tags.forEach((t) => {
      if (!tags.includes(t)) {
        setTags((prev) => [...prev, t]);
      }
    });

    setVlogs((prev) => [newVlog, ...prev]);
  };
/* Just in case u didn't know, coding with half a liter de vodka la bord nu e frumos */
  const updateVlog = (vlogId, updatedFields) => {
    setVlogs((prev) =>
      prev.map((v) => (v.id === vlogId ? { ...v, ...updatedFields } : v))
    );
  };

  const deleteVlog = (vlogId) => {
    setVlogs((prev) => prev.filter((v) => v.id !== vlogId));
  };

  const mostLikedVlogs = [...vlogs].sort((a, b) => b.likes - a.likes);

  return (
    <VlogContext.Provider
      value={{
        vlogs,
        tags,
        mostLikedVlogs,
        toggleLike,
        incrementViews,
        addComment,
        createVlog,
        updateVlog,
        deleteVlog,
      }}
    >
      {children}
    </VlogContext.Provider>
  );
}

export const useVlogs = () => useContext(VlogContext);

/*Leaving theese comments is fun, but i think i should pick up the pace,
 ca in ritmu asta trebuie sa stau 17 ore treaz sa termin ce am de facut*/