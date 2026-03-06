import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

function MovieDetail() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [poster, setPoster] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get movie details from RapidAPI
    axios.get(`https://movies-tv-shows-database.p.rapidapi.com/?movieid=${id}`, {
      headers: {
        'x-rapidapi-key': 'dbaca0130fmsh6918feba52aed85p1f8146jsnf777c50bb016',
        'x-rapidapi-host': 'movies-tv-shows-database.p.rapidapi.com',
        'Content-Type': 'application/json',
        'Type': 'get-movie-details'
      }
    })
    .then(res => {
      setMovie(res.data)
      // Get poster from OMDb
      return axios.get(`/omdb/?apikey=8c3f4471&i=${id}`)
    })
    .then(omdbRes => {
      setPoster(omdbRes.data.Poster)
      setLoading(false)
    })
    .catch(() => setLoading(false))
  }, [id])

  if(loading) return <div className='flex justify-center items-center h-[80vh] text-2xl font-bold text-gray-500'>Loading...</div>

  return (
    <div className='p-8'>
      <div className='flex gap-8 mb-8'>
        <img 
          src={poster && poster !== 'N/A' ? poster : 'https://placehold.co/300x450?text=No+Poster'} 
          alt={movie.title}
          className='w-[250px] h-[350px] object-cover rounded-xl'
        />
        <div>
          <h1 className='text-4xl font-bold mb-2'>{movie.title}</h1>
          <p className='text-gray-500 mb-2'>⭐ {movie.imdb_rating} | {movie.runtime} min | {movie.rated}</p>
          <p className='text-gray-500 mb-2'>📅 {movie.release_date}</p>
          <p className='text-gray-500 mb-4'>🎭 {movie.genres?.join(', ')}</p>
          <p className='text-gray-700 max-w-[600px]'>{movie.description}</p>
          <p className='mt-4'><span className='font-bold'>Stars: </span>{movie.stars?.slice(0,3).join(', ')}</p>
        </div>
      </div>

      {movie.youtube_trailer_key && (
        <div>
          <h2 className='text-2xl font-bold mb-4'>🎬 Trailer</h2>
          <iframe
            className='w-full md:w-[800px] h-[450px] rounded-xl'
            src={`https://www.youtube.com/embed/${movie.youtube_trailer_key}`}
            title={movie.title}
            allowFullScreen
          />
        </div>
      )}
    </div>
  )
}

export default MovieDetail