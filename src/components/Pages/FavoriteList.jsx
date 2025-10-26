import React from 'react'
import { useMovieContext } from '../../contexts/MovieContext'
import Moviecard from '../MovieCard';

const FavoriteList = () => {

  const { favorites } = useMovieContext();
  
  return (
    <div className="favorites-container-wrapper">
      {favorites.length === 0 ? (
        <h2 className="empty-favorites">No favorite movies added yet.</h2>
      ) : (
        <div className="favorites-container">
          {favorites.map((movie) => (
            <Moviecard
              key={movie.id}
              id={movie.id}
              url={movie.url}
              title={movie.title}
              release_date={movie.release_date}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default FavoriteList;