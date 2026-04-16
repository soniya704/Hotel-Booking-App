import React from 'react'
import { items } from '../assets/items'

export const StarRating = ({rating = 4}) => {
  return (
    <>
        {Array(5).fill('').map((_, index) => (
            <img key={index} src={rating > index ? items.starIcon_filled : items.starIcon_outlined} alt='star-icon' className='w-4.5 h-4.5'/>

        ))}

    </>
  )
}
