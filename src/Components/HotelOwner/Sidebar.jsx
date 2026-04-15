import React from 'react'
import { items } from '../../assets/items'
import { NavLink } from 'react-router'

export const Sidebar = () => {

  const sidebarLinks = [
    { name: 'Dashboard', path: '/owner', icons: items.dashboard_icon },
    { name: 'Add Room', path: '/owner/add-room', icons: items.add_icon },
    { name: 'List Room', path: '/owner/list-room', icons: items.list_icon },

  ]


  return (

    <div className='flex flex-col w-16 md:w-64 border-r border-gray-400 text-base h-full transition-all duration-400'>
      {sidebarLinks.map((item, index) => (
        <NavLink to={item.path} key={index} end='/owner' className={({ isActive }) => `flex items-center px-3 py-4 md:px-8 gap-3 ${isActive ? 'border-r-4 md:border-r-[6px]' : 'text-gray-700 bg-blue-600/10 border-blue-500 hover:bg-gray-100/70'}`}>
          <img src={item.icons} alt={item.name} className='min-w-6 min-h-6' />
          <p className='hidden md:block text-center'>{item.name}</p>

        </NavLink>

      ))}



    </div>

  )
}
