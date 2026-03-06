import React, { useState, useEffect } from 'react'

function Watchlist({ watchlist, setWatchlist }) {
  const [search, setSearch] = useState('')
  const [activeGenre, setActiveGenre] = useState('All Genres')
  const [genreList, setGenreList] = useState(['All Genres'])

  // Generate genre list from watchlist
  useEffect(() => {
    let temp = watchlist.map((movieObj) => {
      return movieObj.genre ? movieObj.genre.split(', ')[0] : 'Unknown'
    })
    setGenreList(['All Genres', ...new Set(temp)])
  }, [watchlist])

  const handleDelete = (movie) => {
    let filtered = watchlist.filter(m => m.imdb_id !== movie.imdb_id)
    setWatchlist(filtered)
    localStorage.setItem('movies', JSON.stringify(filtered))
  }

  const filteredMovies = watchlist.filter(movie => {
    const matchesGenre = activeGenre === 'All Genres' || movie.genre?.includes(activeGenre)
    const matchesSearch = movie.title.toLowerCase().includes(search.toLowerCase())
    return matchesGenre && matchesSearch
  })

  return (
    <>
      <div className='flex justify-center flex-wrap m-4 gap-2'>
        {genreList.map(genre => (
          <div
            key={genre}
            onClick={() => setActiveGenre(genre)}
            className={`flex justify-center h-[3rem] w-[9rem] rounded-xl text-white font-bold items-center cursor-pointer mx-2
              ${activeGenre === genre ? 'bg-blue-400' : 'bg-gray-400/50'}`}
          >
            {genre}
          </div>
        ))}
      </div>

      <div className='flex justify-center my-4'>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search For Movies..."
          className="border border-gray-400 bg-gray-200 rounded px-3 py-2 text-black outline-none w-[20rem]"
        />
      </div>

      <div className='overflow-hidden rounded-lg border border-gray m-8'>
        <table className='w-full text-gray-500 text-center'>
          <thead className='border-b-2'>
            <tr>
              <th>Name</th>
              <th>Ratings</th>
              <th>Year</th>
              <th>Genre</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredMovies.map(movie => (
              <tr key={movie.imdb_id} className='border-b-2'>
                <td className='flex items-center px-6 py-4'>
                  <img
                    className='h-[6rem] w-[4rem] object-cover'
                    src={movie.poster !== 'N/A' ? movie.poster : 'https://placehold.co/200x300?text=No+Poster'}
                    alt={movie.title}
                  />
                  <div className='mx-4'>{movie.title}</div>
                </td>
                <td>{movie.rating}</td>
                <td>{movie.year}</td>
                <td>{movie.genre || '-'}</td>
                <td
                  className='text-red-800 cursor-pointer'
                  onClick={() => handleDelete(movie)}
                >
                  Delete
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default Watchlist