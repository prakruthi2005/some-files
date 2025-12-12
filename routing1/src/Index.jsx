import React from 'react'
import { Link } from 'react-router-dom'
import { NavLink } from "./NavList";
function Index() {
  return (
    <div>
      <h1>This is the Index Page</h1>
      <nav>
        <Link to="/home">HomePage||</Link>
        <Link to="/about">AboutPage||</Link>
        <Link to="/content">ContentPage</Link>
        <NavLink to="/contact">ContactPage</NavLink>
      </nav>
    </div>
  )
}

export default Index
