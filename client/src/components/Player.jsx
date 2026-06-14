import { useRef, useEffect, useState } from "react";

function formatTime(sec) {
  if (isNaN(sec) || sec === Infinity) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export default function Player({ track, isPlaying, onTogglePlay, onNext, onPrev }) {
  const audioRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [current, setCurrent] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [audioError, setAudioError] = useState("");

  // Load new track
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setAudioError("");
    if (track?.src) {
      audio.src = track.src;
      if (isPlaying) audio.play().catch(() => {});
    } else {
      audio.removeAttribute("src");
    }
    setProgress(0);
    setCurrent(0);
  }, [track]);

  // Play / pause
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !track?.src) return;
    if (isPlaying) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [isPlaying, track]);

  // Volume
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio.duration) return;
    setProgress((audio.currentTime / audio.duration) * 100);
    setCurrent(audio.currentTime);
    setDuration(audio.duration);
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (audio?.duration) {
      audio.currentTime = (e.target.value / 100) * audio.duration;
      setProgress(e.target.value);
    }
  };

  return (
    <footer className="player">
      <div className="player-track">
        <div className="art">♪</div>
        <div className="track-meta">
          <p className="t-title">{track ? track.title : "Select a track"}</p>
          <p className="t-artist">{track ? track.artist : "—"}</p>
        </div>
      </div>

      <div className="player-controls">
        <div className="control-buttons">
          <button className="ctrl-btn" onClick={onPrev} aria-label="Previous track">⏮</button>
          <button className="ctrl-btn play-btn" onClick={onTogglePlay} aria-label="Play or pause">
            {isPlaying ? "⏸" : "▶"}
          </button>
          <button className="ctrl-btn" onClick={onNext} aria-label="Next track">⏭</button>
        </div>
        <div className="progress-row">
          <span className="time">{formatTime(current)}</span>
          <input
            type="range"
            className="seek"
            min="0"
            max="100"
            value={progress}
            onChange={handleSeek}
          />
          <span className="time">{formatTime(duration)}</span>
        </div>
      </div>

      <div className="player-volume">
        <span className="vol-icon">🔊</span>
        <input
          type="range"
          className="seek vol-bar"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
        />
      </div>

      {audioError && <p className="player-warning">{audioError}</p>}
      {track && !track.src && (
        <p className="player-warning">
          No audio source configured. Add a direct audio file URL (.mp3, .wav, .ogg).
        </p>
      )}
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onEnded={onNext}
        onLoadedMetadata={handleTimeUpdate}
        onError={() =>
          setAudioError(
            "Could not play this track. Use a direct audio file URL (.mp3, .wav, .ogg)."
          )
        }
      />
    </footer>
  );
}
