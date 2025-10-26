import React, { useEffect, useState } from 'react'
import Moviecard from '../MovieCard.jsx'
import {getPopularMovies, searchMovies} from '../../services/api.js'

const MoviesList = () => {
  
  const [movies, setMovies] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = React.useState("");

  useEffect( ()=> {
    const loadPopularMovies = async()=>{
      try{
        const popularMovies = await getPopularMovies()
        setMovies(popularMovies.results)
      } catch (err){
        console.log(err);
        setError("Failed to load movies")
      }finally{
        setLoading(false)
      }
    }
    if(searchQuery.trim().length === 0){
      setMovies([])
      loadPopularMovies()
    }
  },[searchQuery])



  function handleFormSubmit(e){  
    e.preventDefault()
    if(!searchQuery.trim()) return 
    if (loading) return
    const searchResults = async(query)=>{
      try{
        setMovies([])
        const resultMovies = await searchMovies(query)
        setMovies(resultMovies.results)
        setError(null)
      }catch(err){
        console.log(err);
        setError("Failed to search movies")
      }finally{
        setLoading(false)
      }
    }
    searchResults(searchQuery)
  }

  return (
    <>
    <div className='search-div'>
      <form onSubmit={handleFormSubmit} className='search-form'>
       <input 
          type="text"
          className='search-box'
          value={searchQuery}
          placeholder='Searching for movies'
          onChange={(e) => {
            setSearchQuery((e.target.value).toLowerCase())

          }}
          />
       <button type="submit">Search</button>
      </form>
    </div>
    {loading ? <h2>Loading...</h2> : error ? <h2>{error}</h2> :
    (
    <div className='app'>
        {movies.map( (movie) =>
          // movie.title.toLowerCase().startsWith(searchQuery) &&
             <Moviecard key={movie.id} id={movie.id} url={movie.poster_path} title={movie.title} release_date={movie.release_date} />
        )}
        
    </div>
    )}

    </>
  )
}

export default MoviesList