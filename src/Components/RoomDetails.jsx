import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router'
import { facilityIcons, items, roomCommonData, roomDummyData } from '../assets/items';
import { StarRating } from './StarRating';

export const RoomDetails = () => {

  const { id } = useParams()
  const [room, setRoom] = useState(null);
  const [mainImage, setMainImage] = useState(null)

  useEffect(() => {
    const room = roomDummyData.find(room => room._id === id)
    room && setRoom(room)
    room && setMainImage(room.images[0])

  }, [])
  return room && (
    <div className=' px-4 md:px-16 lg:px-24 xl:px-32 py-28 md:py-35'>
      {/* Room details */}
      <div className='flex flex-col md:flex-row items-start md:items-center gap-2'>
        <h1 className='text-3xl md:text-4xl'>{room.hotel.name} <span className='font-inter text-sm'>{room.roomType}</span></h1>
        <p className='bg-orange-500 text-white px-3 py-1.5 font-inter rounded-full text-xs'>20% OFF</p>
      </div>

      {/* Room rating */}

      <div className='flex items-center gap-1 mt-2'>
        <StarRating />
        <p className='ml-2'>200+ reviews</p>
      </div>

      <div className='flex items-center text-gray-500 mt-2 gap-1'>
        <img src={items.location_icon} alt='location-icon' />
        <span>{room.hotel.address}</span>
      </div>

      {/* Room Images */}

      <div className='flex flex-col md:flex-row gap-6 mt-6'>
        <div className='lg:w-1/2 w-full'>
          <img src={mainImage} alt='' className='w-full rounded-xl object-cover shadow-lg' />
        </div>

        <div className='grid grid-cols-2 w-full lg:w-1/2 gap-4'>
          {room?.images.length > 1 && room.images.map((image, index) => (
            <img src={image} alt='Room Image' key={index} className={`w-full rounded-xl object-cover shadow-md cursor-pointer ${mainImage === image && 'outline-3 outline-orange-500'}`} onClick={() => setMainImage(image)} />
          ))}
        </div>
      </div>

      <div className='flex flex-col md:flex-row md:justify-between mt-10'>
        <div className='flex flex-col'>
          <h1 className='text-3xl md:text-4xl'>Experience luxury like never before</h1>
          <div className='flex flex-wrap items-center mb-6 gap-4 mt-3'>
            {room.amenities.map((item, index) => (
              <div className='flex items-center px-3 py-2 bg-gray-100 gap-2 rounded-lg'>
                <img src={facilityIcons[item]} alt={item} className='w-5 h-5' />
                <p className='text-xs'>{item}</p>

              </div>

            ))}
          </div>
        </div>
        {/* Room Price */}
        <p className='text-2xl font-medium'>${room.pricePerNight} /night</p>
      </div>

      <form className='flex flex-col md:flex-row items-start md:items-start justify-between p-6 mt-16 mx-auto rounded-xl max-w-6xl shadow-[0px_0px_20px_rgba(0,0,0,0.05)]'>
        <div className='flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-10 text-gray-500'>
          <div>
            <label htmlFor='CheckIn' className='font-medium'>Check In</label>
            <input type='' id='CheckInDate' placeholder='Check-In' className='w-full rounded px-3 py-2 border border-gray-300 mt-1.5 outline-none' required/>
          </div>
          <div className='w-px h-15 bg-gray-500/50 max-md:hidden'></div>

            <div>
            <label htmlFor='Check Out' className='font-medium'>Check Out</label>
            <input type='' id='CheckOutDate' placeholder='Check-Out' className='w-full rounded px-3 py-2 border border-gray-300 mt-1.5 outline-none' required/>
          </div>

            <div className='w-px h-15 bg-gray-500/50 max-md:hidden'></div>

              <div>
            <label htmlFor='guests' className='font-medium'>Guests</label>
            <input type='' id='guests' placeholder='0' className='w-full rounded px-3 py-2 border border-gray-300 mt-1.5 outline-none' required/>
          </div>
          <button className='bg-blue-700 hover:bg-blue-500 active:scale-95 text-white rounded-md max-md:w-full max-md:mt-6 md:px-24 py-3 md:py-4 text-base cursor-pointer'>Check Availability</button>
        </div>
      </form>

      {/*Common Specification */}
      <div className='mt-24 space-y-4'>
        {roomCommonData.map((spec, index) => (
          <div className='flex items-start ga-2'>
            <img src={spec.icon} alt={`${spec.title}-icon`} className='w-4.5'/>
            <div>
              <p className='text-base'>{spec.title}</p>
              <p className='text-gray-500'>{spec.description}</p>
            </div>

          </div>
        ))}
      </div>

      <div className='max-w-3xl border-y border-gray-400 text-gray-500 my-15 py-10'>
        <p>Guest will be allocated on the ground floor acording to availability.you get a two bedroom apartment has a true city feeling. The price quoted is for two guest, at the guest slot please mark the number of guests to get the exact price for groups. The guests will be allocated ground floor acording to availability. you get the comfortable two bedroom apartment that has a true city feeling.</p>

      </div>

      {/* Hosted by*/}
      <div className='flex flex-col items-start gap-4'>
        <div className='flex gap-4'>
          <img src='https://tse2.mm.bing.net/th/id/OIP.K9q-gO3H3db3FXPVdJ55UQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3S' alt='HOST' className='w-14 h-14 md:w-18 md:h-18 rounded-full'/>
          <div>
            <p className='text-lg md:text-xl'>Hosted by {room.hotel.name}</p>
            <div className='flex items-center mt-1'>
              <StarRating />
              <p className='ml-2'>200 + reviews</p>
            </div>
          </div>
        </div>
        <button className='bg-blue-700 text-white hover:bg-blue-500 mt-4 px-6 py-2.5 rounded transition-all cursor-pointer'>Contact Now</button>

      </div>

    </div>
  )
}
