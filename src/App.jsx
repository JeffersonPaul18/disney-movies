import { useEffect, useState } from "react";
import Row from "./components/Row";
import TrailerModal from "./components/TrailerModal";

// Imágenes locales
import disneyLogo from "./assets/disney.png";
import pixarLogo from "./assets/pixar.png";
import marvelLogo from "./assets/marvel.png";
import starwarsLogo from "./assets/starwars.png";
import natgeoLogo from "./assets/natgeo.png";

const API_KEY = "2ec0d66f5bdf1dd12eefa0723f1479cf";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p/original";


export default function App() {
  const [heroMovies, setHeroMovies] = useState([]);
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  const [trailerKey, setTrailerKey] = useState(null);

// Cargar películas populares para el hero
  useEffect(() => {
    fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=es-ES`)
      .then((res) => res.json())
      .then((data) => setHeroMovies(data.results.slice(0, 5)));
  }, []);

  // Rotar imágenes automáticamente
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroIndex((prev) =>
        prev + 1 >= heroMovies.length ? 0 : prev + 1
      );
    }, 5000);
    return () => clearInterval(interval);
  }, [heroMovies]);

  // Función para abrir tráiler
  const handleMovieClick = async (movieId) => {
    const res = await fetch(
      `${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}&language=es-ES`
    );
    const data = await res.json();
    const trailer = data.results.find((v) => v.type === "Trailer");
    if (trailer) {
      setTrailerKey(trailer.key);
    } else {
      alert("No se encontró tráiler para esta película.");
    }
  };

  const categories = [
    { name: "Disney", img: disneyLogo },
    { name: "Pixar", img: pixarLogo },
    { name: "Marvel", img: marvelLogo },
    { name: "Star Wars", img: starwarsLogo },
    { name: "NatGeo", img: natgeoLogo },
  ];

  return (
    <div className="bg-black min-h-screen text-white">
      {/* NAVBAR */}
      <nav className="flex items-center space-x-8 px-6 py-4 bg-black bg-opacity-80 fixed w-full z-10">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/3/3e/Disney%2B_logo.svg"
          alt="Disney+"
          className="w-20"
        />
        <ul className="flex space-x-6 text-sm">
          <li className="hover:text-gray-400">Inicio</li>
          <li className="hover:text-gray-400">Búsqueda</li>
          <li className="hover:text-gray-400">Mi Lista</li>
          <li className="hover:text-gray-400">Originales</li>
          <li className="hover:text-gray-400">Películas</li>
          <li className="hover:text-gray-400">Series</li>
        </ul>
      </nav>

      {/* HERO */}
      {heroMovies.length > 0 && (
        <header
          className="h-[70vh] bg-cover bg-center relative"
          style={{
            backgroundImage: `url(${IMAGE_URL}${heroMovies[currentHeroIndex].backdrop_path})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10"></div>
          <div className="absolute bottom-10 left-10 z-10">
            <h1 className="text-5xl font-bold drop-shadow-lg">
              {heroMovies[currentHeroIndex].title}
            </h1>
            <p className="max-w-lg mt-4 text-gray-200 drop-shadow-md">
              {heroMovies[currentHeroIndex].overview}
            </p>
            <button
              onClick={() =>
                handleMovieClick(heroMovies[currentHeroIndex].id)
              }
              className="mt-4 bg-white text-black px-4 py-2 rounded hover:bg-gray-200"
            >
              ▶ Ver Tráiler
            </button>
          </div>
        </header>
      )}

      {/* CATEGORÍAS */}
      <section className="grid grid-cols-2 sm:grid-cols-5 gap-6 px-6 py-8 mt-6">
        {categories.map((cat) => (
          <div
            key={cat.name}
            onClick={() => setSelectedCategory(cat.name)}
            className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden 
                 hover:scale-105 hover:border-blue-500 
                 hover:shadow-[0_0_15px_#1f80e0] 
                 transition-all duration-300 cursor-pointer 
                 flex items-center justify-center h-28 w-full"
          >
            <img src={cat.img} 
            alt={cat.name} 
            className="object-contain max-h-[60%] max-w-[80%]"
            />
          </div>
        ))}
      </section>

      {/* FILAS */}
      <main className="px-6 pt-6">
        <Row
          title="Populares en Disney+"
          fetchUrl={`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=es-ES`}
          onMovieClick={handleMovieClick}
        />
        <Row
          title="Mejor Valoradas"
          fetchUrl={`${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=es-ES`}
          onMovieClick={handleMovieClick}
        />
        <Row
          title="Próximos Estrenos"
          fetchUrl={`${BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=es-ES`}
          onMovieClick={handleMovieClick}
        />
      </main>

      {/* MODAL TRÁILER */}
      {trailerKey && (
        <TrailerModal
          videoKey={trailerKey}
          onClose={() => setTrailerKey(null)}
        />
      )}
    </div>
  );
}
