import "../styles/trailer.css";

function TrailerModal({ trailerKey, closeModal }) {
  if (!trailerKey) return null;

  return (
    <div className="modal-overlay" onClick={closeModal}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={closeModal}>
          ✕
        </button>

        <iframe
          src={`https://www.youtube.com/embed/${trailerKey}`}
          title="Movie Trailer"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

export default TrailerModal;