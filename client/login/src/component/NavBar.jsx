import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <nav>
      <Link to='/'>Home</Link> |
      <Link to='/Register'>Register</Link> |
      <Link to='/Login'>Login</Link> |
        <Link to='/Contactus'> Contact Us</Link>
    </nav>
  )
}

export default NavBar
