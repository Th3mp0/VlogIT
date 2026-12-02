/*
t's the eye of the tiger, it's the thrill of the fight
Risin' up to the challenge of our rival
And the last known survivor stalks his prey in the night
And he's watching us all with the eye of the tiger

          ..... ..
          XXXXX:::XXXXXXXXXXXXX
        XXX:XXXXXXXXXXXXXXXXXXXXXX:
      XXXXX:XXXXXXX:XXXXXXX:XXXXX::
     .::IXX::XXXXXX:XXXX::.:':XXXX::
    ..::::XX:XXXXXX:XXXX:'::':XXXXX::
   ..:::'X:XXXXXXXX':XXXX:XXXXXXXX':.
   ...:X'.'XXXXXXXXX.XXXXXXXXXXXX'XXX:.
  ....:X.:XXXXXXXXXXXXXXXXXXXXXX:'XXXX:
  ...."X.XXXXXXXXXXXXXXXXX"""'' :XXXXXX:
  ...::'"""''''"'""""'''        :XXXXXX:
  ...."X.XXXXXXXXXXXXXXXXX"""'' :XXXXXX:
  ...::'"""''''"'""""'''        :XXXXXX:
  ..:.:.....                    .:XXXXX:
  :..::.....                    :'XXXXX:
   .:::....                     .:XXXXX
    ::''''                      .:XXXXX
    .      ....,,     ......     :XXXXX
  :::   .::"   XXX  ::'   ''":   .XXXX:.
  :.:   :::"MM'""X   .:"MM '.     "X";.:
  ::'     I:..:.:X    ."''.'      .::' :
 ::XI     .    XI                :::  :
   :XX         XI                .::"':
   :X' .:.     /X.              .:::  .
   """....    /XXX.:XX.         ...: .
    ":....    '"""'             ..::.
     ':...                      ...:
      :....  :..:II:II:..:     ...:
      ':....  ::.              ..::
       ':...   '"""""'    .    .:::
      ':....  ::.              ..::
       ':...   '"""""'    .    .:::
         .:...               . ..::::'
         ':....            : ..:::XXL:.
    ...:::X:...         .:::::'  XXXXXXX
.:::XXXXXXX::::::......:::::'   .XXXXXXX
XXXXXXXXXXX:::::::::::::::'    .XXXXXXXX
XXXXXXXXXXX'::::::::::::'   .'.:XXXXXXXX
XXXXXXXXXXX.'::::::::::'  .'   .XXXXXXXX
XXXXXXXXXXX   ':::::::'. ,'   .XXXXXXXXX
XXXXXXXXXXX    ':::::'.;     .XXXXXXXXXX
XXXXXXXXXXX    .'WWWW.      .XXXXXXXXXXX
XXXXXXXXXX.   .'WWWWWW     .XXXXXXXXXXXX
XXXXXXXXXX,   .:WWWW" '    .XXXXXXXXXXXX
XXXXXXXXXX  :  WWW'       XXXXXXXXXXXXXX
XXXXXXXXX' .  WWW'    .XXXXXXXXXXXXXXXXX

JFK didn't die for me to lose my shit over this


I mean era o idee mai buna daca si dormeam putin si nu scriam codu asta pe 8 cafele
 si o sticla de vodka dar acm ce sa faci, partialele nu se pregatesc singure...

 1 down (Analiza) 2 more to go (ALGAED si PCLP)


*/

const express = require("express");
const protect = require("../middleware/authMiddleware");
const Vlog = require("../models/Vlog");

const router = express.Router();

router.patch("/:id/view", async (req, res) => {
  try {
    const vlog = await Vlog.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    );

    if (!vlog) {
      return res.status(404).json({ message: "Vlogul nu a fost gasit." });
    }

    res.json(vlog);
  } catch (error) {
    res.status(500).json({ message: "Eroare la actualizarea vizualizarilor.", error: error.message });
  }
});

router.post("/", protect, async (req, res) => {
  try {
    const { title, description, videoUrl, thumbnail, tags } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: "Titlul si descrierea sunt obligatorii." });
    }

    const newVlog = await Vlog.create({
      author: req.user._id,
      authorName: req.user.nume,
      title,
      description,
      tags: Array.isArray(tags) ? tags : [],
      videoUrl: videoUrl || "",
      thumbnail: thumbnail || "",
    });

    res.status(201).json(newVlog);
  } catch (error) {
    res.status(500).json({ message: "Eroare la crearea vlogului.", error: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const vlog = await Vlog.findById(req.params.id);
    if (!vlog) {
      return res.status(404).json({ message: "Vlogul nu a fost gasit." });
    }
    res.json(vlog);
  } catch (error) {
    res.status(500).json({ message: "Eroare la preluarea vlogului.", error: error.message });
  }
});

router.delete("/:id", protect, async (req, res) => {
  try {
    const vlog = await Vlog.findById(req.params.id);
    if (!vlog) {
      return res.status(404).json({ message: "Vlogul nu a fost gasit." });
    }

    if (vlog.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Nu ai permisiunea sa stergi acest vlog." });
    }

    await vlog.deleteOne();
    res.json({ message: "Vlog sters cu succes.", id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: "Eroare la stergerea vlogului.", error: error.message });
  }
});

router.patch("/:id/like", protect, async (req, res) => {
  try {
    const vlog = await Vlog.findById(req.params.id);
    if (!vlog) {
      return res.status(404).json({ message: "Vlogul nu a fost gasit." });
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

router.get("/", async (req, res) => {
  try {
    const { search, tags } = req.query;
    const filter = {};

    if (tags && tags.trim()) {
      const tagsArray = tags.split(",").map((t) => t.trim()).filter(Boolean);
      if (tagsArray.length > 0) {
        filter.tags = { $all: tagsArray };
      }
    }

    if (search && search.trim()) {
      const safeSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { title: { $regex: safeSearch, $options: "i" } },
        { description: { $regex: safeSearch, $options: "i" } },
      ];
    }

    const vlogs = await Vlog.find(filter).sort({ createdAt: -1 });
    res.json(vlogs);
  } catch (error) {
    res.status(500).json({ message: "Eroare la preluarea vlogurilor.", error: error.message });
  }
});

router.post("/:id/comments", protect, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ message: "Comentariul nu poate fi gol." });
    }

    const vlog = await Vlog.findById(req.params.id);
    if (!vlog) {
      return res.status(404).json({ message: "Vlogul nu a fost gasit." });
    }

    vlog.comments.push({
      author: req.user._id,
      authorName: req.user.nume,
      text: text.trim(),
    });

    const updatedVlog = await vlog.save();
    res.status(201).json(updatedVlog);
  } catch (error) {
    res.status(500).json({ message: "Eroare la adaugarea comentariului.", error: error.message });
  }
});

router.put("/:id", protect, async (req, res) => {
  try {
    const vlog = await Vlog.findById(req.params.id);
    if (!vlog) {
      return res.status(404).json({ message: "Vlogul nu a fost gasit." });
    }

    if (vlog.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Nu ai permisiunea sa editezi acest vlog." });
    }

    const { title, description, videoUrl, thumbnail, tags } = req.body;
    if (description !== undefined) vlog.description = description;
    if (title !== undefined) vlog.title = title;
    if (Array.isArray(tags)) vlog.tags = tags;
    if (thumbnail !== undefined) vlog.thumbnail = thumbnail;
    if (videoUrl !== undefined) vlog.videoUrl = videoUrl;

    const updatedVlog = await vlog.save();
    res.json(updatedVlog);
  } catch (error) {
    res.status(500).json({ message: "Eroare la editarea vlogului.", error: error.message });
  }
});

module.exports = router;

/* Cum drq e mai rapid sa caut chestii cu ascii art cand ma plictisesc
 decat coke ranturile mele obisnuite, WTF */