import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import styles from "./MovieDetail.module.css";
import { FaStar } from "react-icons/fa";

interface DetailedMovie {
  Title: string;
  Year: string;
  Poster: string;
  Plot: string;
  Actors: string;
  Genre: string;
  imdbRating: string;
  Runtime: string;
}

function MovieDetail() {
  const { id } = useParams<{ id: string }>(); 
  const [movie, setMovie] = useState<DetailedMovie | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    async function fetchMovieDetails() {
      try {
        setLoading(true);
        const apiKey = import.meta.env.VITE_OMDB_API_KEY;
        const response = await fetch(`https://www.omdbapi.com/?i=${id}&plot=full&apikey=${apiKey}`);
        const data = await response.json();

        if (data.Response === "True") {
          setMovie(data);
        } else {
          setError(data.Error || "Информация о фильме не найдена");
        }
      } catch (err) {
        setError("Ошибка при загрузке данных");
      } finally {
        setLoading(false);
      }
    }

    fetchMovieDetails();
  }, [id]);

  if (loading) {
    return <div className="status-message">Загрузка информации о фильме...</div>;
  }

  if (error || !movie) {
    return (
      <div className="status-message error">
        <p>{error}</p>
        <Link to="/" className="back-btn">Назад на главную</Link>
      </div>
    );
  }

  return (
  <div className="app-wrapper">
    <header className="site-header">
      <Link to="/" style={{ textDecoration: 'none' }}>
        <div className="logo">CineWawe</div>
      </Link>
    </header>

    <main className="main-content">
      <Link to="/" className={styles['back-btn']}>← Назад к поиску</Link>

      <div className={styles['movie-detail-container']}>
        <div className={styles['movie-detail-poster']}>
          <img 
            src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/320x450?text=No+Poster"} 
            alt={movie.Title} 
          />
        </div>

        <div className={styles['movie-detail-info']}>
          <h1>{movie.Title}</h1>
          <div className={styles['movie-meta']}>
            <span className={styles.rating}>
              <FaStar style={{marginRight: '5px', color: '#ffc107'}} />
               {movie.imdbRating}
              </span>
            <span>{movie.Year}</span>
            <span>{movie.Runtime}</span>
          </div>
          <p><strong>Жанр:</strong> {movie.Genre}</p>
          <p><strong>В ролях:</strong> {movie.Actors}</p>
          <p className={styles.plot}><strong>Описание:</strong> {movie.Plot}</p>
        </div>
      </div>
    </main>

    <footer className="site-footer">
      <p>2026 CineWawe</p>
    </footer>
  </div>
);
}

export default MovieDetail;