import React from 'react'
import { items } from '../../assets/items'
import { Link } from 'react-router'
import { UserButton } from '@clerk/react'

export const Navbar = () => {
    return (
        <div className='flex items-center justify-between transition-all px-4 md:px-8 duration-400 py-3 bg-white border-b border-gray-400'>
            <Link>
                <img src={items.logo} alt='' className='h-9 invert opacity-80' />

            </Link>
            <UserButton />
        </div>
    )
}
