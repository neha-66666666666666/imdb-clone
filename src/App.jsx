import React, { useState, useEffect } from 'react'
import Navbar from "./components/Navbar"
import Watchlist from "./components/Watchlist"
import Movies from "./components/Movies"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Banner from './components/Banner'
import MovieDetail from './components/MovieDetail'

function App() {
  const [watchlist, setWatchlist] = useState([])

  // Load from localStorage when app starts
  useEffect(() => {
    let moviesFromLocalStorage = localStorage.getItem('movies')
    if(!moviesFromLocalStorage) {
      return
    }
    setWatchlist(JSON.parse(moviesFromLocalStorage))
  }, [])

  const handletoAddWatchlist = (movie) => {
    let newMovieWatchlist = [...watchlist, movie]
    localStorage.setItem('movies', JSON.stringify(newMovieWatchlist))
    setWatchlist(newMovieWatchlist)
  }

  const handleRemoveFromWatchlist = (movie) => {
    let filterWatchlist = watchlist.filter((movieObj) => {
      return movieObj.imdb_id != movie.imdb_id
    })
    localStorage.setItem('movies', JSON.stringify(filterWatchlist))
    setWatchlist(filterWatchlist)
  }

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<><Banner/><Movies watchlist={watchlist} handletoAddWatchlist={handletoAddWatchlist} handleRemoveFromWatchlist={handleRemoveFromWatchlist}/></>} />
        <Route path='/watchlist' element={<Watchlist watchlist={watchlist} setWatchlist={setWatchlist}/>} />
        <Route path='/movie/:id' element={<MovieDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App