require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const trackRoutes = require("./routes/tracks");
const playlistRoutes = require("./routes/playlists");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/tracks", trackRoutes);
app.use("/api/playlists", playlistRoutes);

app.get("/", (req, res) => {
  res.send("Music Player API is running");
});

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/musicplayer";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error("MongoDB connection error:", err));
