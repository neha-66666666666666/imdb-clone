import React, { useState, useEffect } from 'react'
import MovieCard from './MovieCard'
import axios from 'axios'
import Pagination from './Pagination'

function Movies({handletoAddWatchlist, handleRemoveFromWatchlist,watchlist}) {
  const [movies, setMovies] = useState([])
  const [pageNo, setpageNo] = useState(1)
  const [loading, setLoading] = useState(true)

  const handlePrev = () => {
    if(pageNo == 1){ setpageNo(pageNo) } 
    else { setpageNo(pageNo-1) }
  }

  const handleNext = () => {
    setpageNo(pageNo+1)
  }

  useEffect(() => {
    setLoading(true)
    axios.get(`https://movies-tv-shows-database.p.rapidapi.com/?page=${pageNo}`, {
      headers: {
        'x-rapidapi-key': 'dbaca0130fmsh6918feba52aed85p1f8146jsnf777c50bb016',
        'x-rapidapi-host': 'movies-tv-shows-database.p.rapidapi.com',
        'Content-Type': 'application/json',
        'Type': 'get-trending-movies'
      }
    })
    .then(res => {
      const trendingMovies = res.data.movie_results.slice(0, 6) // reduced to 6

      const posterPromises = trendingMovies.map(movie =>
        axios.get(`/omdb/?apikey=8c3f4471&i=${movie.imdb_id}`)
        .then(omdbRes => ({
          ...movie,
          poster: omdbRes.data.Poster,
          rating: omdbRes.data.imdbRating,
          genre: omdbRes.data.Genre  // ✅ add this line
        }))
        .catch(() => ({ ...movie, poster: null, rating: 'N/A',genre: '-' }))
      )

      Promise.all(posterPromises).then(moviesWithPosters => {
        setMovies(moviesWithPosters)
        setLoading(false)
      })
    })
  }, [pageNo])

  return (
    <div className='p-5'>
      <div className='text-2xl font-bold text-center m-5'>Trending Movies</div>
      
      {loading ? (
        <div className='flex justify-center items-center h-[40vh]'>
          <div className='text-2xl font-bold text-gray-500'>Loading Movies...</div>
        </div>
      ) : (
        <div className='flex flex-row flex-wrap justify-around gap-4'>
          {movies.map(movie => (
            <MovieCard key={movie.imdb_id} movie={movie} handletoAddWatchlist={handletoAddWatchlist} handleRemoveFromWatchlist={handleRemoveFromWatchlist} watchlist={watchlist}/>
          ))}
        </div>
      )}

      <Pagination pageNo={pageNo} handlePrev={handlePrev} handleNext={handleNext}/>
    </div>
  )
}

export default Movies