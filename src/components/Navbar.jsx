import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='navbar'>
        <h1><Link to={"/"}>Movies Search App</Link></h1>

      <div className='links-div'>
        <Link to={"/"}>Home</Link>
        <Link to={"/favorites"}>Favorites</Link>
      </div>

        <div className='auth-div'>
            <button className='auth-btn'>Sign In</button>
            <button className='auth-btn'>Log In</button>
        </div>
    </div>
  )
}

export default Navbar