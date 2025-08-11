// src/components/Row.jsx
import { useEffect, useState, useRef } from "react";

const IMAGE_URL = "https://image.tmdb.org/t/p/original";

export default function Row({ title, fetchUrl, onMovieClick }) {
  const [movies, setMovies] = useState([]);
  const rowRef = useRef();

  useEffect(() => {
    fetch(fetchUrl)
      .then((res) => res.json())
      .then((data) => setMovies(data.results))
      .catch((err) => console.error(err));
  }, [fetchUrl]);

  const scrollLeft = () => {
    rowRef.current.scrollBy({ left: -800, behavior: "smooth" });
  };

  const scrollRight = () => {
    rowRef.current.scrollBy({ left: 800, behavior: "smooth" });
  };

  return (
    <div className="mb-8 relative">
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <div
        ref={rowRef}
        className="flex overflow-x-scroll scrollbar-hide space-x-4 scroll-smooth"
      >
        {movies.map((movie) => (
          <img
            key={movie.id}
            src={`${IMAGE_URL}${movie.backdrop_path}`}
            alt={movie.title}
            onClick={() => onMovieClick(movie.id)}
            className="w-64 h-36 object-cover rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
          />
        ))}
      </div>
      <button
        onClick={scrollLeft}
        className="absolute left-0 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 p-2 rounded-full hover:bg-opacity-80"
      >
        ◀
      </button>
      <button
        onClick={scrollRight}
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 p-2 rounded-full hover:bg-opacity-80"
      >
        ▶
      </button>
    </div>
  );
}
