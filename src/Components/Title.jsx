import React from 'react'

export const Title = ({title, subTitle, font, align}) => {
  return (
    <div className={`flex flex-col items-center justify-center text-center ${align === 'left' && 'md:items-start md:text-left'}`}>
        <h1 className={`text-4xl md:text-[40px] ${font}`}>{title}</h1>
        <p className='text-sm md:text-base text-gray-500/80 mt-2 max-w-174'>{subTitle}</p>
    </div>
  )
}
