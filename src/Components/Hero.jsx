import React from 'react'
import { SlCalender } from "react-icons/sl";
import { cities, items } from '../assets/items';

export const Hero = () => {
  return (
    <div className="flex flex-col items-start justify-center px-6 text-white md:px-16 lg:px-24 xl:px-32 bg-[url('src/assets/heroImage.png')] bg-no-repeat bg-cover bg-center h-screen">
        <p className='bg-[#49b9ff] rounded-full px-3.5 py-1 mt-20'>
            The Ultimate Hotel Experience 
        </p>
          <h1 className='max-w-xl md:text-5xl md:text-leading-[56px] font-bold md:font-extrabold mt-2'>Discover Your Favourite Gateway Destination</h1>
          <p className='max-w-130 mt-2 text-sm md:text-base'>Unparalleled luxury and comfort awaits at the world's most exclusive hotel and resorts, start your journey today </p>

          <form className='bg-white text-gray-500 px-6 py-4 mt-8 flex flex-col md:flex-row max-sm:items-start gap-4 max-sm:mx-auto'>
            <div>
                <div className='flex items-center gap-2'>
                    <img src={items.calender_icon} alt='calender-icon' className='h-4'/>
                    <label htmlFor='destinationIcon'>Destination</label>

                </div>
                <input type='text' list='destinations' placeholder='Type here' className='rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none'/>
                <datalist id='destinations'>
                    {cities.map((city, index) => (
                        <option value={city} key={index}></option>

                    ))}
                </datalist>
            </div>
            <div>
                  <div className='flex items-center gap-2'>
                    <img src={items.calender_icon} alt='' className='h-4'/>
                    <label htmlFor='CheckIn'>Check In</label>
                </div>
                <input type='date' className='rounded border border-gray-300 px-3 py-1.5 mt-1.5 text-sm outline-none' />
            </div>

            <div>
                <div className='flex items-center gap-2'>
                    <svg className="w-4 h-4 text-gray-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" >
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 10h16M8 14h8m-4-7V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z" />
                    </svg>
                    <label htmlFor='CheckOut'>Check Out</label>
                </div>
                  <input type='date' className='rounded border border-gray-300 px-3 py-1.5 mt-1.5 text-sm outline-none' />
            </div>

            <div className='flex md:flex-col max-md:items-center max-md:gap-2'>
                <label htmlFor='guests'>Guests</label>
                <input min={1} max={4} type='number' placeholder='0' className='rounded border border-gray-200 px-3 py-1.5 mt-1.5 outline-none max-w-16'/>
            </div>
            <button className='flex items-center justify-center gap-1 px-4 py-3 bg-black text-white max-md:w-full max-md:py-1 my-auto cursor-pointer rounded'>
                <img src={items.searchIcon} alt='' className='h-7'/>
                <span>Search</span>
            </button>

           
          </form>
        
    </div>
  )
}
