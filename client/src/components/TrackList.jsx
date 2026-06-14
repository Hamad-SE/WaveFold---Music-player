function formatDuration(sec) {
  if (!sec) return "--:--";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export default function TrackList({ tracks, currentTrackId, onPlay, onDelete }) {
  if (tracks.length === 0) {
    return <p className="empty-state">No tracks match your search.</p>;
  }

  return (
    <ul className="track-list">
      {tracks.map((track, i) => (
        <li
          key={track._id}
          className={`track-item ${currentTrackId === track._id ? "playing" : ""}`}
          onClick={() => onPlay(track)}
        >
          <span className="track-num">{i + 1}</span>
          <div className="track-info">
            <p className="t-name">{track.title}</p>
            <p className="t-by">{track.artist}</p>
          </div>
          <span className="track-tag">{track.category}</span>
          <span className="track-len">{formatDuration(track.duration)}</span>
          <button
            className="track-delete"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(track._id);
            }}
            aria-label={`Delete ${track.title}`}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
