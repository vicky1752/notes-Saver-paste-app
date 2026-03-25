import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex flex-row gap-4 text-2xl text-sky-700 bg-red-300 mb-6 pl-6' >
      <NavLink to={'/'}>
         Home
      </NavLink>
      <NavLink to={"/pastes"}>
        Pastes
      </NavLink>
    </div>
  )
}

export default Navbar
