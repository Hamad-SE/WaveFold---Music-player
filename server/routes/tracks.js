const express = require("express");
const router = express.Router();
const Track = require("../models/Track");

// GET all tracks (supports ?search= & ?category=)
router.get("/", async (req, res) => {
  try {
    const { search, category } = req.query;
    const query = {};

    if (category && category !== "all") {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { artist: { $regex: search, $options: "i" } },
      ];
    }

    const tracks = await Track.find(query).sort({ createdAt: -1 });
    res.json(tracks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET single track
router.get("/:id", async (req, res) => {
  try {
    const track = await Track.findById(req.params.id);
    if (!track) return res.status(404).json({ message: "Track not found" });
    res.json(track);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create track
router.post("/", async (req, res) => {
  try {
    const { title, artist, category, src, cover, duration } = req.body;
    const track = new Track({ title, artist, category, src, cover, duration });
    await track.save();
    res.status(201).json(track);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update track
router.put("/:id", async (req, res) => {
  try {
    const track = await Track.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!track) return res.status(404).json({ message: "Track not found" });
    res.json(track);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE track
router.delete("/:id", async (req, res) => {
  try {
    const track = await Track.findByIdAndDelete(req.params.id);
    if (!track) return res.status(404).json({ message: "Track not found" });
    res.json({ message: "Track deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
