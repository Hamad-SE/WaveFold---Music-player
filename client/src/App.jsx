import { useState, useEffect, useCallback } from "react";
import Sidebar from "./components/Sidebar";
import TrackList from "./components/TrackList";
import TrackForm from "./components/TrackForm";
import Player from "./components/Player";
import { getTracks, createTrack, deleteTrack } from "./api";

const categoryLabels = {
  all: "All Tracks",
  lofi: "Lo-fi",
  electronic: "Electronic",
  acoustic: "Acoustic",
  ambient: "Ambient",
  rock: "Rock",
  pop: "Pop",
  jazz: "Jazz",
};

export default function App() {
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [showForm, setShowForm] = useState(false);

  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const fetchTracks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = {};
      if (category !== "all") params.category = category;
      if (search) params.search = search;
      const res = await getTracks(params);
      setTracks(res.data);
    } catch (err) {
      const message =
        err.response?.data?.message || err.message ||
        "Could not load tracks. Is the API server running on port 5000?";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [category, search]);

  useEffect(() => {
    fetchTracks();
  }, [fetchTracks]);

  const handlePlay = (track) => {
    if (currentTrack?._id === track._id) {
      setIsPlaying((p) => !p);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
    }
  };

  const handleTogglePlay = () => {
    if (!currentTrack && tracks.length) {
      setCurrentTrack(tracks[0]);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((p) => !p);
  };

  const handleNext = () => {
    if (!tracks.length) return;
    const idx = tracks.findIndex((t) => t._id === currentTrack?._id);
    const next = tracks[(idx + 1) % tracks.length];
    setCurrentTrack(next);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    if (!tracks.length) return;
    const idx = tracks.findIndex((t) => t._id === currentTrack?._id);
    const prev = tracks[(idx - 1 + tracks.length) % tracks.length];
    setCurrentTrack(prev);
    setIsPlaying(true);
  };

  const handleAddTrack = async (data) => {
    try {
      const res = await createTrack(data);
      setShowForm(false);
      // Refresh list if it matches current filters
      fetchTracks();
      if (!currentTrack) setCurrentTrack(res.data);
    } catch (err) {
      setError("Could not add track.");
    }
  };

  const handleDeleteTrack = async (id) => {
    try {
      await deleteTrack(id);
      if (currentTrack?._id === id) {
        setCurrentTrack(null);
        setIsPlaying(false);
      }
      setTracks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError("Could not delete track.");
    }
  };

  return (
    <>
      <div className="app">
        <Sidebar
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
        />

        <main className="main">
          <div className="main-header">
            <h1>{categoryLabels[category] || "All Tracks"}</h1>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <span className="track-count">
                {tracks.length} track{tracks.length !== 1 ? "s" : ""}
              </span>
              <button className="add-track-btn" onClick={() => setShowForm((s) => !s)}>
                {showForm ? "Close" : "+ Add Track"}
              </button>
            </div>
          </div>

          {showForm && (
            <TrackForm onAdd={handleAddTrack} onCancel={() => setShowForm(false)} />
          )}

          {error && <div className="error-banner">{error}</div>}

          {loading ? (
            <p className="loading-state">Loading tracks…</p>
          ) : (
            <TrackList
              tracks={tracks}
              currentTrackId={currentTrack?._id}
              onPlay={handlePlay}
              onDelete={handleDeleteTrack}
            />
          )}
        </main>
      </div>

      <Player
        track={currentTrack}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </>
  );
}
