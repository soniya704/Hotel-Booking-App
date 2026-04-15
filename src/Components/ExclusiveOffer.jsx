import React from 'react'
import { Title } from './Title'
import { exclusiveOffers, items } from '../assets/items'

export const ExclusiveOffer = () => {
  return (
    <div className='flex flex-col items-center bg-slate-50 px-6 md:px-16 lg:px-24 xl:px-32 
    pt-20 pb-30 '>
      <div className='flex flex-col md:flex-row items-center justify-between w-full'>
        <Title align='left' title='Exclusive Offers' subTitle='Take advantage of our limited-time offers and special packages to enhance your stay and create unforgatable memories' />
        <button className='flex items-center gap-2 group  max-md:mt-12 cursor-pointer'>
          View all offer
          <img src={items.arrow} alt='' className='group-hover:translate-x-1 transition-all' />
        </button>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12'>
        {exclusiveOffers.map((item) => (
          <div key={item._id} className='flex flex-col items-start group justify-between px-4 gap-1 pt-12 relative md:pt-18 text-white bg-no-repeat bg-center bg-cover'
            style={{ backgroundImage: `url(${item.image})` }}>
            <div>
              <p className='text-xs text-gray-800 px-3 py-1 absolute top-4 left-4 bg-white font-medium rounded-full'>{item.priceOff} % OFF</p>
              <p className='text-2xl font-medium'>{item.title}</p>
              <p>{item.description}</p>
              <p className='text-xs text-white/50 mt-3'>{item.expiryDate}</p>
            </div>

            <button className='flex items-center group gap-2 mt-4 mb-5 font-medium cursor-pointer '>View Offer
              <img src={items.arrow} alt='' className=' invert group-hover:translate-x-1 transition-all' />
            </button>

          </div>


        ))}
      </div>
    </div>
  )
}
