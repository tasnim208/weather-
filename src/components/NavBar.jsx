import React from 'react'
import {Link} from 'react-router-dom'
import '../styles/NavBar.css'
export default function NavBar() {
  return(
    <nav className='navbar'>
        <ul className='nav-links'>
          <li>
            <Link to ="/">Accueil</Link>
          </li>
          <li>
            <Link to ="/Weather">weather</Link>
          </li>
          <li>
            <Link to ="/About">A props</Link>
          </li>
        </ul>
    </nav>
  )
}