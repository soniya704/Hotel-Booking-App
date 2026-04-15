import React from 'react'
import { roomDummyData } from '../assets/items'
import { HotelCard } from './HotelCard'
import { Title } from './Title'
import { useNavigate } from 'react-router'

export const FeatureDestination = () => {

    // this page make after hotelcard

    const navigate = useNavigate()
  return (
    <div className='flex flex-col items-center bg-slate-50 px-6 md:px-16 lg:px-24 py-20 '>
        <Title title='Feature destination' subTitle='Discovred our handpicked selection of exceptional properties around the world, offering unparalled luxury and unforfetable experiences'/>
        <div className='flex flex-wrap items-center justify-center mt-20 gap-6'>
            {roomDummyData.slice(0,4).map((room, index) => (
                <HotelCard key={room._id} room={room} index={index}/>

            ))}
        </div>
        <button className='bg-white rounded px-4 py-2 text-sm font-medium border border-gray-400 my-20 transition-all cursor-pointer hover:bg-gray-50'
         onClick={() => {navigate('/rooms'); scrollTo(0, 0)}}>View All Destination</button>
    </div>
  )
}
