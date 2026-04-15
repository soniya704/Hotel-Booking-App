import React, { useState } from 'react'
import {  facilityIcons, items, roomDummyData } from '../assets/items'
import { useNavigate } from 'react-router'
import { StarRating } from '../Components/StarRating'

const CheckBox = ({label, selected  = false, onChange = () => {}}) => {
   return(
    <label className='flex items-cente text-sm mt-2 gap-3 cursor-pointer'>
      <input type='radio' checked={selected} onChange={() => onChange(label)} />
      <span className='font-light select-none'>{label}</span>
    </label>
   )

}


const RadioButton = ({label, selected = false, onChange = () => {} }) => {
    return (<label className='flex items-center text-sm mt-2 gap-3 cursor-pointer'>
        <input type='radio' name='sortOptions' checked={selected} onChange={(e) => onChange(e.target.checked, label)} />
        <span className='font-light select-none'>{label}</span>
    </label>
    )

}


export const AllRoom = () => {
    const navigate = useNavigate()
    const [openFilters, setOpenFilters] = useState(false)

    const roomTypes = [
        'Double Room',
        'Single Room',
        'Luxury Room',
        'Family Suit'
    ]

    const priceRanges = [
        '0 to 500',
        '500 to 1000',
        '1000 to 1500',
        '1500 to 2000'
    ]

    const sortOptions = [
        'Price Low to High',
        'Price High to Low',
        'Newest First'
    ]
    return (
        <div className='flex flex-col-reverse items-start justify-between lg:flex-row pt-28 md:pt-35 px-4 md:px-16 lg:px-24 xl:px-32'>
            <div>
                <div className='flex flex-col items-start text-left'>
                    <h1 className='text-4xl md:text-[40px]'>Hotel Rooms</h1>
                    <p className='text-sm md:text-base text-gray-500/90 mt-2 max-w-174'>ake advantage of our limited-time offers and special packages to enhance your stay and create unforgateable memories.</p>

                </div>
                {roomDummyData.map((room) => (
                    <div key={room._id} className='flex flex-col items-start md:flex-row py-10  border-b gap-6 border-gray-300 last:b-32 last:border-0'>
                        <img src={room.images[0]} alt='Room-img' title='View Room Details' className='max-h-65 md:w-1/2 rounded-xl shadow-lg object-cover cursor-pointer' onClick={() => { navigate(`/rooms/${room._id}`); scrollTo(0, 0) }} />
                        <div className='md:w-1/2 flex flex-col gap-2'>
                            <p className='text-gray-500'>{room.hotel.city}</p>
                            <p className='text-3xl tex-gray-800 cursor-pointer'>{room.hotel.name}</p>
                            <div className='flex items-center'>
                                <StarRating />
                                <p className='ml-2'>200 + reviews</p>
                            </div>

                            <div className='flex items-center mt-2 text-gray-500 text-sm gap-1'>
                                <img src={items.location_icon} alt='' />
                                {room.hotel.address}
                            </div>

                            {/* room amenities */}
                            <div className='flex flex-wrap items-center gap-4 mt-3 mb-6'>
                                {room.amenities.map((item, index) => (
                                    <div key={index} className='flex items-center px-3 py-2 gap-2 bg-[#f5f5ff]/50 rounded-lg'>
                                        <img src={facilityIcons[item]} alt={item} className='w-5 h-5' />
                                        <p className='text-xs'>{item}</p>

                                    </div>
                                ))}
                            </div>
                            <p className='text-xs text-gray-700 font-medium'>
                                {room.pricePerNight}/night</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* filter */}
            <div className='text-gray-800 w-80 max-lg:mb-8 min-lg:mt-16 border border-gray-300 bg-white'>
                <div className={`flex items-center justify-between min-lg:border-b px-5 py-2.5 
                border-gray-300 ${openFilters && 'border-b'}`}>
                    <p className='text-lg text-gray-800 font-medium'>FILTER</p>
                    <div className='text-xs cursor-pointer'>
                        <span className='lg:hidden' onClick={() => setOpenFilters(!openFilters)}>{openFilters ? 'HIDE' : 'SHOW'}</span>
                        <span className='hidden lg:block'>CLEAR</span>
                    </div>
                </div>

                <div className={`${openFilters ? 'h-auto' : 'h-0 lg:h-auto'} overflow-hidden transition-all duration-500`}>
                    <div className='px-5 pt-5'>
                        <p className='text-gray-800 font-medium pb-2'>Popular Filters</p>
                        {roomTypes.map((room, index) => (
                            <CheckBox key={index} label={room} />
                        ))}

                    </div>

                    <div className='px-5 pt-5'>
                        <p className='text-gray-800 font-medium pb-2'>Price range</p>
                        {priceRanges.map((range, index) => (
                            <CheckBox key={index} label={`$ ${range}`} />
                        ))}

                    </div>

                    <div className='px-5 pt-5 pb-7'>
                        <p className='text-gray-800 font-medium pb-2'>Sort By</p>
                        {sortOptions.map((option, index) => (
                            <RadioButton key={index} label={option} />
                        ))}

                    </div>
                </div>

            </div>

        </div>
    )
}
