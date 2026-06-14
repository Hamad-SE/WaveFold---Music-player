require("dotenv").config();
const mongoose = require("mongoose");
const Track = require("./models/Track");

const sampleTracks = [
  {
    title: "Morning Drift",
    artist: "Soft Echo",
    category: "lofi",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: 184,
  },
  {
    title: "Neon Skyline",
    artist: "Pulse Vector",
    category: "electronic",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: 221,
  },
  {
    title: "Wooden Porch",
    artist: "River Tone",
    category: "acoustic",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: 167,
  },
  {
    title: "Quiet Static",
    artist: "Soft Echo",
    category: "ambient",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    duration: 240,
  },
  {
    title: "Midnight Loop",
    artist: "Glass Circuit",
    category: "electronic",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    duration: 198,
  },
  {
    title: "Rainy Window",
    artist: "River Tone",
    category: "lofi",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    duration: 175,
  },
  {
    title: "Open Field",
    artist: "Wren & Co.",
    category: "acoustic",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    duration: 210,
  },
  {
    title: "Deep Hollow",
    artist: "Glass Circuit",
    category: "ambient",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    duration: 255,
  },
];

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/musicplayer";

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    await Track.deleteMany({});
    await Track.insertMany(sampleTracks);
    console.log("Database seeded with sample tracks");
    process.exit(0);
  })
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  });
