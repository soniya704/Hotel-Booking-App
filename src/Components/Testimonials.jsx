import React from 'react'
import { Title } from './Title'
import { testimonials } from '../assets/items'
import { StarRating } from './StarRating'

export const Testimonials = () => {
    return (
        <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 pt-20 pb-30 
    bg-slate-50'>
            <Title title='What Our Guests Say' subTitle='Discover discerning why travelers consistently choose quickstay for their exclusive and luxurious accomodations around the world' />
            <div className='flex flex-wrap items-center gap-6 mt-20'>
                {testimonials.map((testimonial, index) => (
                    <div key={index} className='bgg-white rounded-xl p-5 shadow'>
                        <div className='flex items-center gap-3'>
                            <img src={testimonial.image} alt={testimonial.name} className='w-12 h-12 founded-full' />
                            <div>
                                <p className='text-xl'>{testimonial.name}</p>
                                <p className='text-gray-500'>{testimonial.address}</p>
                            </div>
                        </div>
                        <div className='flex items-center gap-1 mt-4'>
                            <StarRating />
                        </div>

                        <p className='max-w-90 text-gray-500 mt-4'>{testimonial.review}</p>


                    </div>

                ))}

            </div>

        </div>
    )
}
