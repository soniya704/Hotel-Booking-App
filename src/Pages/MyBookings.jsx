import React, { useState } from 'react'
import { Title } from '../Components/Title'
import { items, userBookingsDummyData } from '../assets/items'


export const MyBookings = () => {

    const [bookings, setBookings] = useState(userBookingsDummyData)
    return (
        <div className='px-4 md:px-16 lg:px-24 xl:px-32 py-28 md:pb-35 md:pt-32'>

            <Title title='My Bookings' subTitle='Easily manage past, current, and upcoming hotel reservations in one place. plan your trio seemlesly just a few click' align='left' />

            <div className='max-w-6xl w-full mt-8 text-gray-500'>

                <div className='hidden md:grid md:grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 font-medium text-base py-3'>
                    <div className='w-1/3'>Hotels</div>
                    <div className='w-1/3'>Date & Timings</div>
                    <div className='w-1/3'>Payments</div>

                </div>

                {bookings.map((booking) => (
                    <div className='grid grid-cols-1 md:grid-cols-[3fr_2fr_1fr] border-b w-full border-gray-300 py-6 first:border-t'>
                        <div className='flex flex-col md:flex-row'>
                            <img src={booking.room.images[0]} alt='hotel-img' className='min-md:w-44 shodow object-cover rounded' />
                            <div className='flex flex-col max-md:mt-3 min-md:ml-4 gap-1.5'>
                                <p className='text-2xl'>{booking.hotel.name}<span className='font-inter text-sm'>{booking.hotel.roomType}</span></p>

                                <div className='flex items-center text-sm text-gray-500 gap-1'>
                                    <img src={items.location_icon} alt='' />
                                    <span>{booking.hotel.address}</span>
                                </div>

                                <div className='flex items-center text-sm text-gray-500 gap-1'>
                                    <img src={items.guest_icon} alt='' />
                                    <span>Guest; {booking.guests}</span>
                                </div>
                                <p>Total: ${booking.totalPrice}</p>
                            </div>
                          
                        </div>
                          <div className='flex flex-row md:items-center gap-8 md:gap-12 mt-3'>
                                <div>
                                    <p>Check In:</p>
                                    <p>{new Date(booking.checkInDate).toDateString()}</p>
                                </div>

                                <div>
                                    <p>Check Out:</p>
                                    <p>{new Date(booking.checkOutDate).toDateString()}</p>
                                </div>
                            </div>

                               {/* ------Payment status------- */}
                            <div className='flex flex-col items-start justify-center pt-3'>
                                <div className='flex items-center gap-2'>
                                    <div className={`w-3 h-3 rounded-full ${booking.isPaid ? 'bg-green-500' : 'bg-red-500'}`}></div>
                                    <p className={`text-sm ${booking.isPaid ? 'text-gray-500' : 'text-red-500'}`}>{booking.isPaid ? 'Paid' : 'Unpaid'}</p>
                                </div>
                                {booking.isPaid && (
                                    <button className='text-xs rounded-full px-4 py-1.5 border border-gray-400  hover:bg-gray-50 transition-all cursor-pointer'>Pay Now</button>
                                )}
                            </div>

                    </div>

                ))}

            </div>
        </div>
    )
}
