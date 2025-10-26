import React from 'react'
import Navbar from './components/Navbar.jsx'
import MoviesList from './components/Pages/MoviesList.jsx'
import { Routes, Route } from 'react-router-dom'
import FavoriteList from './components/Pages/FavoriteList.jsx'
import { MovieProvider } from './contexts/MovieContext.jsx'

const App = () => {
  return (
    <MovieProvider>
      <Navbar/>
      <div>
        <Routes>
          <Route path='/' element={<MoviesList />}/>
          <Route path='/favorites' element={<FavoriteList />}/>
        </Routes>
      </div>
    </MovieProvider>
  )
}

export default App