import React, { useState } from 'react'
import { Title } from '../../Components/Title'
import { dashboardDummyData, items } from '../../assets/items'

export const Dashboard = () => {

  const [dashboarddata, setDashboarddata] = useState(dashboardDummyData)
  return (
    <div>
      <Title align='left' title='Dashboard' subTitle='Monitor your room listings, track bookings amd analyze round-all in one place. stay ypdated with real-time insight to ensure smooth operations' />
      <div className='flex gap-4 my-8'>

        {/* -----Total Bookings------ */}

        <div className='bg-primary/3 border border-primary/10 flex p-4 pr-8 rounded'>
          <img src={items.totalBooking_icon} alt='' className='max-sm:hidden h-10' />
          <div className='flex flex-col sm:ml-4 font-medium'>
            <p className='text-blue-500 text-lg'>Total Bookings</p>
            <p className='text-neutral-400 text-base'>{dashboarddata.totalBookings}</p>
          </div>
        </div>

           {/* -----Total revenue-----*/}
        <div className='bg-primary/3 border border-primary/10 flex p-4 pr-8 rounded'>
          <img src={items.totalRevenue_icon} alt='' className='max-sm:hidden h-10' />
          <div className='flex flex-col sm:ml-4 font-medium'>
            <p className='text-blue-500 text-lg'>Total Revnue</p>
            <p className='tet-neutral-400 text-base'>{dashboarddata.totalRevnue}</p>
          </div>
        </div>
      </div>

        {/*----- Recent bookings-----*/}
        <h1 className='text-xl text-blue-950/70 font-medium mb-5'>Recent Bookings</h1>
        <div className='w-full max-w-6xl rounded-lg overflow-y-scroll max-h-80 border border-gray-400'>
          <table className='w-full'>
            <thead className='bg-gray-50'>
              <tr>
                <th className='text-gray-500 font-medium px-4 py-3'>
                  User Name
                </th>
                 <th className='text-gray-500 font-medium px-4 py-3 max-sm:hidden'>
                  Room Name
                </th>
                 <th className='text-gray-500 font-medium px-4 py-3 text-center'>
                  Total Amount
                </th>
                 <th className='text-gray-500 font-medium px-4 py-3 text-center'>
                  Payment Status
                </th>
              </tr>
            </thead>

            <tbody className='text-sm'>
              {dashboarddata.bookings.map((item, index) => (
                <tr key={index}>
                  <td className='text-gray-700 border-t px-4 py-3 border-gray-400'>
                    {item.user.userName}</td>
                      <td className='text-gray-700 border-t px-4 py-3 border-gray-400 max-sm:hidden'>
                    {item.room.roomType}</td>
                        <td className='text-gray-700 border-t px-4 py-3 border-gray-400 text-center'>
                    {item.totalPrice}</td>
                        <td className='text-gray-700 border-t px-4 py-3 border-gray-400 flex'>
                          <button className={`text-xs rounded-full mx-auto px-3 py-1 ${item.isPaid ? 'bg-green-500 text-green-200' : 'bg-amber-200 text-red-500'}`}>{item.isPaid ? 'Completed' : 'Pending'}</button>
                        </td>
                </tr>

              ))}

            </tbody>
          </table>
        </div>



    </div>
  )
}
