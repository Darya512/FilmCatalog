import { useEffect, useState } from "react";
import './App.css';
import { Link } from "react-router-dom";

interface Movie {
  imdbID: string;
  Title: string;
  Poster: string;
  Year: string;
  Type: string;
}

function MovieSkeleton() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-img skeleton"></div>
      <div className="skeleton-title skeleton"></div>
      <div className="skeleton-text skeleton"></div>
    </div>
  );
}

function Movies() {
  const [films, setFilms] = useState<Movie[]>([]);
  const [search, setSearch] = useState<string>("Batman");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  async function fetchMovies(searchQuery: string = search) {
    if (!searchQuery.trim()) {
      setError("Введите название фильма для поиска");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setFilms([]);

      const response = await fetch(`https://www.omdbapi.com/?s=${searchQuery}&apikey=${import.meta.env.VITE_OMDB_API_KEY}`);
      const data = await response.json();
        
      if (data.Response === "True") {
        setFilms(data.Search);
      } else {
        setError(data.Error || "Фильмы не найдены");
      }
    } catch (error) {
      setError("Ошибка при подключении к серверу");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchMovies("Batman");
  }, []);

  const handleLogoClick = () => {
    setSearch("Batman");
    fetchMovies("Batman");
  };

  return (
    <div className="app-wrapper">
      <header className="site-header">
        <div className="logo" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
          CineWawe
        </div>

        <form
          className="search-form"
          onSubmit={(e) => {
            e.preventDefault();
            fetchMovies();
          }}
        >
          <input
            type="text"
            className="input"
            placeholder="Искать фильмы.."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="search-btn">
            Search
          </button>
        </form>
      </header>
      <main className="main-content">
  {error && <p className="status-message error">{error}</p>}
  
  <div className="moviesGrid">
    {loading && 
      Array.from({ length: 8 }).map((_, index) => (
        <MovieSkeleton key={index} />
      ))
    }

    {!loading && films.map(film => (
  <Link to={`/movie/${film.imdbID}`} key={film.imdbID} className="moviesCard-link" style={{ textDecoration: 'none' }}>
    <div className="moviesCard">
      <img 
        src={film.Poster !== "N/A" ? film.Poster : "https://via.placeholder.com/320x450?text=No+Poster"} 
        alt={film.Title}
      />
      <h2>{film.Title}</h2>
      <p>{film.Year}</p>
    </div>
  </Link>
))}
  </div>
</main>

      <footer className="site-footer">
        <p>2026 CineWawe</p>
      </footer>
    </div>
  );
}

export default Movies;