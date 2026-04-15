import React from 'react'
import { Navbar } from '../../Components/HotelOwner/Navbar'
import { Sidebar } from '../../Components/HotelOwner/Sidebar'
import { Outlet } from 'react-router'

export const Layout = () => {
  return (
    <div>
      <Navbar />
      <div className='flex h-full'>
        <Sidebar />
        <div className='flex-1 pt-10 p-4 md:px-10 h-full'>
          <Outlet />

        </div>
      </div>
      
      
    </div>
  )
}
