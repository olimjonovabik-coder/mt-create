import React from 'react'
import { Outlet } from 'react-router-dom'
import { StickyNavbar } from '../Components/Navbar'

const Layout = () => {
  return (
    <div>
        <StickyNavbar/>
        <Outlet />      
    </div>
  )
}

export default Layout
