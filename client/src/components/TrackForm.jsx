import { useState } from "react";

const categories = ["lofi", "electronic", "acoustic", "ambient", "rock", "pop", "jazz"];

export default function TrackForm({ onAdd, onCancel }) {
  const [form, setForm] = useState({
    title: "",
    artist: "",
    category: "lofi",
    src: "",
  });
  const [formError, setFormError] = useState("");

  const isYouTubeUrl = (url) =>
    /(?:youtube\.com\/watch\?|youtube\.com\/embed\/|youtu\.be\/)/i.test(url);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setFormError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.artist.trim()) return;
    if (form.src && isYouTubeUrl(form.src)) {
      setFormError(
        "YouTube URLs are not supported. Use a direct audio file URL (.mp3, .wav, .ogg)."
      );
      return;
    }
    onAdd(form);
    setForm({ title: "", artist: "", category: "lofi", src: "" });
  };

  return (
    <form className="track-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="title"
        placeholder="Track title"
        value={form.title}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="artist"
        placeholder="Artist name"
        value={form.artist}
        onChange={handleChange}
        required
      />
      <select name="category" value={form.category} onChange={handleChange}>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c.charAt(0).toUpperCase() + c.slice(1)}
          </option>
        ))}
      </select>
      <input
        type="text"
        name="src"
        placeholder="Audio URL (direct file URL, optional)"
        value={form.src}
        onChange={handleChange}
      />
      {formError && <div className="form-error">{formError}</div>}
      <div className="form-actions">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn-primary">
          Add Track
        </button>
      </div>
    </form>
  );
}
