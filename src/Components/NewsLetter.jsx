import React from 'react'
import { Title } from './Title'
import { items } from '../assets/items'

export const NewsLetter = () => {
  return (
    <div className='flex flex-col items-center max-w-5xl lg:w-full px-4 py-12 md:py-16 mt-2 lg:mx-auto bg-gray-900 my-30 text-white'>
        <Title title='Stay Inspired' subTitle='Join Our Newsleeter and be the first to discover new destinations, exclusive offers, and travel inspiration.'/>
        <div className='flex flex-col md:flex-row items-center gap-4 mt-6'>
            <input type='' placeholder='Enter Your email' className='bg-white/50 px-4 py-2.5 border border-white/20 rounded outline-none max-w-66 w-full'/>
            <button className='flex items-center justify-center gap-2 group bg-black px-4 md:px-7 py-2.5 '>Subcribe
                <img src={items.arrow} alt='' className='invert group-hover:translate-x-1 transition-all'/>
            </button>
        </div>

    </div>
  )
}
