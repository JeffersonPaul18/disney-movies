// src/components/TrailerModal.jsx
export default function TrailerModal({ videoKey, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
      <div className="relative w-3/4 h-3/4">
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${videoKey}?autoplay=1`}
          title="Trailer"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
        />
        <button
          onClick={onClose}
          className="absolute top-2 right-2 bg-red-600 px-3 py-1 rounded"
        >
          X
        </button>
      </div>
    </div>
  );
}
