import { RiPokerHeartsFill } from "react-icons/ri";
import { RiPokerHeartsLine } from "react-icons/ri";
import {useMovieContext} from '../contexts/MovieContext.jsx'

const Moviecard = (movie) => {
  const { addToFavorites, removeFromFavorites, isFavorite } = useMovieContext();

  const favorite = isFavorite(movie.id);

  function handleFavoriteClick() {
    if (favorite) {
      removeFromFavorites(movie.id);
    } else {
      addToFavorites(movie);
    }
  }

  return (
    <div className="movie-card" key={movie.id}>
      <div className="movie-poster">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.url}`}
          alt={movie.title}
          className="movie-image"
        />
      </div>
      <div className="movie-overlay">
        <button className="favourite-btn" onClick={handleFavoriteClick}>
          {favorite ? <RiPokerHeartsFill /> : <RiPokerHeartsLine />}
        </button>
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date?.split("-")[0]}</p>
      </div>
    </div>
  );
};

export default Moviecard;
