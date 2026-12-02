const express = require("express");
const Vlog = require("../models/Vlog");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// GET /api/vlogs - Toate vlogurile (cu filtrare opțională după ?search=... și ?tags=tag1,tag2)
router.get("/", async (req, res) => {
  try {
    const { search, tags } = req.query;
    const filter = {};

    if (search && search.trim()) {
      const safeSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { title: { $regex: safeSearch, $options: "i" } },
        { description: { $regex: safeSearch, $options: "i" } },
      ];
    }

    if (tags && tags.trim()) {
      const tagsArray = tags.split(",").map((t) => t.trim()).filter(Boolean);
      if (tagsArray.length > 0) {
        filter.tags = { $all: tagsArray };
      }
    }

    const vlogs = await Vlog.find(filter).sort({ createdAt: -1 });
    res.json(vlogs);
  } catch (error) {
    res.status(500).json({ message: "Eroare la preluarea vlogurilor.", error: error.message });
  }
});

// GET /api/vlogs/:id - Detalii pentru un singur vlog
router.get("/:id", async (req, res) => {
  try {
    const vlog = await Vlog.findById(req.params.id);
    if (!vlog) {
      return res.status(404).json({ message: "Vlogul nu a fost găsit." });
    }
    res.json(vlog);
  } catch (error) {
    res.status(500).json({ message: "Eroare la preluarea vlogului.", error: error.message });
  }
});

// POST /api/vlogs - Creare vlog nou (rută protejată)
router.post("/", protect, async (req, res) => {
  try {
    const { title, description, videoUrl, thumbnail, tags } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: "Titlul și descrierea sunt obligatorii." });
    }

    const newVlog = await Vlog.create({
      title,
      description,
      videoUrl: videoUrl || "",
      thumbnail: thumbnail || "",
      tags: Array.isArray(tags) ? tags : [],
      author: req.user._id,
      authorName: req.user.nume,
    });

    res.status(201).json(newVlog);
  } catch (error) {
    res.status(500).json({ message: "Eroare la crearea vlogului.", error: error.message });
  }
});

// PUT /api/vlogs/:id - Editare vlog (doar autorul)
router.put("/:id", protect, async (req, res) => {
  try {
    const vlog = await Vlog.findById(req.params.id);
    if (!vlog) {
      return res.status(404).json({ message: "Vlogul nu a fost găsit." });
    }

    if (vlog.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Nu ai permisiunea să editezi acest vlog." });
    }

    const { title, description, videoUrl, thumbnail, tags } = req.body;
    if (title !== undefined) vlog.title = title;
    if (description !== undefined) vlog.description = description;
    if (videoUrl !== undefined) vlog.videoUrl = videoUrl;
    if (thumbnail !== undefined) vlog.thumbnail = thumbnail;
    if (Array.isArray(tags)) vlog.tags = tags;

    const updatedVlog = await vlog.save();
    res.json(updatedVlog);
  } catch (error) {
    res.status(500).json({ message: "Eroare la editarea vlogului.", error: error.message });
  }
});

// DELETE /api/vlogs/:id - Ștergere vlog (doar autorul)
router.delete("/:id", protect, async (req, res) => {
  try {
    const vlog = await Vlog.findById(req.params.id);
    if (!vlog) {
      return res.status(404).json({ message: "Vlogul nu a fost găsit." });
    }

    if (vlog.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Nu ai permisiunea să ștergi acest vlog." });
    }

    await vlog.deleteOne();
    res.json({ message: "Vlog șters cu succes.", id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: "Eroare la ștergerea vlogului.", error: error.message });
  }
});

// PATCH /api/vlogs/:id/like - Adaugă sau scoate like (rută protejată)
router.patch("/:id/like", protect, async (req, res) => {
  try {
    const vlog = await Vlog.findById(req.params.id);
    if (!vlog) {
      return res.status(404).json({ message: "Vlogul nu a fost găsit." });
    }

    const userId = req.user._id.toString();
    const alreadyLiked = vlog.likes.some((id) => id.toString() === userId);

    if (alreadyLiked) {
      vlog.likes = vlog.likes.filter((id) => id.toString() !== userId);
    } else {
      vlog.likes.push(req.user._id);
    }

    const updatedVlog = await vlog.save();
    res.json(updatedVlog);
  } catch (error) {
    res.status(500).json({ message: "Eroare la actualizarea like-ului.", error: error.message });
  }
});

// POST /api/vlogs/:id/comments - Adaugă comentariu (rută protejată)
router.post("/:id/comments", protect, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ message: "Comentariul nu poate fi gol." });
    }

    const vlog = await Vlog.findById(req.params.id);
    if (!vlog) {
      return res.status(404).json({ message: "Vlogul nu a fost găsit." });
    }

    vlog.comments.push({
      author: req.user._id,
      authorName: req.user.nume,
      text: text.trim(),
    });

    const updatedVlog = await vlog.save();
    res.status(201).json(updatedVlog);
  } catch (error) {
    res.status(500).json({ message: "Eroare la adăugarea comentariului.", error: error.message });
  }
});

// PATCH /api/vlogs/:id/view - Incrementează numărul de vizualizări
router.patch("/:id/view", async (req, res) => {
  try {
    const vlog = await Vlog.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    );

    if (!vlog) {
      return res.status(404).json({ message: "Vlogul nu a fost găsit." });
    }

    res.json(vlog);
  } catch (error) {
    res.status(500).json({ message: "Eroare la actualizarea vizualizărilor.", error: error.message });
  }
});

module.exports = router;