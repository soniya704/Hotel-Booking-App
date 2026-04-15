import React, { useState } from 'react'
import { Title } from '../../Components/Title'
import { roomDummyData } from '../../assets/items'

export const ListRoom = () => {

  const [rooms, setRooms] = useState(roomDummyData)
  return (
    <div>
      <Title align='left' title='Room Listings' subTitle='View edit and manage all listed keep the information up-to-date to provide the best experience for users' />
      <p className='text-gray-500 mt-8 mb-2'>All Room</p>

      <div className='w-full max-w-3xl text-center rounded max-h-80 border border-gray-400'>
        <table className='w-full'>
          <thead className='bg-gray-50'>
            <tr>
              <th className='text-gray-800 font-medium px-4 p-3'>Name</th>
              <th className='text-gray-800 font-medium px-4 p-3'>Facility</th>
              <th className='text-gray-800 font-medium px-4 p-3'>Price /night</th>
              <th className='text-gray-800 font-medium px-4 p-3 text-center'>Action</th>
            </tr>
          </thead>

          <tbody>
            {rooms.map((item, index) => (
              <tr>
                <td className='text-gray-700 border-t px-4 py-4 border-gray-400'>
                  {item.roomType}</td>
                <td className='text-gray-700 border px-4 py-4 border-gray-400 max-sm:hidden'>
                  {item.amenities.join(', ')}
                </td>
                <td className='text-gray-700 border px-4 py-4 border-gray-400'>
                  {item.pricePerNight}
                </td>
                <td className='text-gray-700 border px-4 py-4 border-gray-400 text-sm  text-center'>
                  <label className='relative inline-flex items-center text-gray-700 cursor-pointer'>
                    <input type='checkbox' className='sr-only peer' checked={item.isAvailable} />

                    <div className='w-12 h-7 rounded-full transition-colors peer peer-checked:bg-blue-700 duration-200'>
                      <span className='absolute top-1 dot left-1 w-5 h-5 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-5'></span>

                    </div>
                  </label>

                </td>
              </tr>

            ))}
          </tbody>
        </table>

      </div>
    </div>
  )
}
