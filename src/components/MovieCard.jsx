import React from 'react'
import { useNavigate } from 'react-router-dom'

function MovieCard({ movie, handletoAddWatchlist, handleRemoveFromWatchlist, watchlist = [] }) {
  const navigate = useNavigate()

  function doesContain(movie) {
    for(let i = 0; i < watchlist.length; i++) {
      if(watchlist[i].imdb_id == movie.imdb_id) {
        return true
      }
    }
    return false
  }

  return (
    <div 
      onClick={() => navigate(`/movie/${movie.imdb_id}`)}
      className='h-[40vh] w-[200px] bg-center bg-cover rounded-xl hover:scale-110 duration-300 hover:cursor-pointer flex flex-col justify-between items-end' 
      style={{backgroundImage: movie.poster && movie.poster !== 'N/A' 
        ? `url(${movie.poster})` 
        : `url(https://placehold.co/200x300?text=No+Poster)`
      }}
    >
      {doesContain(movie) 
        ? <div onClick={(e) => { e.stopPropagation(); handleRemoveFromWatchlist(movie) }} className='m-4 bg-gray-900/60'>&#10060;</div>
        : <div onClick={(e) => { e.stopPropagation(); handletoAddWatchlist(movie) }} className='m-4 bg-gray-900/60'>&#128525;</div>
      }
    </div>
  )
}

export default MovieCard