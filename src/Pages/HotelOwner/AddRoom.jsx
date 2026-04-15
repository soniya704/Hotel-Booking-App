import React, { useState } from 'react'
import { Title } from '../../Components/Title'
import { items } from '../../assets/items'

export const AddRoom = () => {

  const [image, setImage] = useState({
    1: null,
    2: null,
    3: null,
    4: null
  })

  const [inputs, setInputs] = useState({
    roomType: 0,
    pricePerNight: 0,
    amenities: {
      'Free Wifi': false,
      'Free Breakfast': false,
      'Room Service': false,
      'Mountain View': false,
      'Pool Access': false
    }
  })
  return (
    <div>
      <Title align='left' title='Add Room' subTitle='Fill in the details carefully and accurate room pricing, amenities, to enhance the user  booking experience' />

      {/* Upload area for images*/}
      <p className='text-gray-800 mt-10'>Images</p>
      <div className='grid grid-cols-2 md:flex flex-wrap my-2 gap-4'>
        {Object.keys(image).map((key) => (
          <label htmlFor={`roomImage${key}`} key={key}>
            <img src={image[key] ? URL.createObjectURL(image[key]) : items.upload_area} alt='' className='max-h-13 opacity-80 cursor-pointer' />
            <input type='file' id={`roomImage${key}`} accept='image/*' hidden onChange={e => setImage({ ...image, [key]: e.target.files[0] })} />

          </label>
        ))}
      </div>

      <div className='w-full flex max-sm:flex-row sm:gap-4 mt-4'>
        <div className='flex-1 max-w-48'>
          <p className='text-gray-800 mt-4'>Room Type</p>
          <select className='w-full mt-2 p-3 rounded borer border-gray-400' value={inputs.roomType} onChange={e => setImage({ ...inputs, roomType: e.target.value })}>
            <option value=''>Select Room Type</option>
            <option value='Single Room'>Single Room</option>
            <option value='Double Room'>Double Room</option>
            <option value='Luxury room'>Luxury Room</option>
            <option value='Family suite'>Family Suite</option>
          </select>
        </div>

        <div>
          <p className='text-gray-800 mt-4'>Price<span className='text-xs'> /night</span></p>
          <input type='' placeholder='0' value={inputs.pricePerNight} className='w-28 mt-1 p-2 border border-gray-400' onChange={e => setImage({ ...inputs, pricePerNight: e.target.value })} />
        </div>
      </div>

      <p className='text-gray-800 mt-4'>Amenities</p>
      <div>
        {Object.keys(inputs.amenities).map((amenity, index) => (
          <div key={index}>
            <input type='checkbox' id={`amenities${index+1}`} checked={inputs.amenities[amenity]} onChange={() => setInputs({...inputs, amenities: {...inputs.amenities,[amenity]: !inputs.amenities[amenity]}})}/>
            <label htmlFor={`amenities${index+1}`}>{amenity}</label>

          </div>

        ))}
      </div>
      <button className='bg-blue-700 text-white px-8 py-2 mt-8 rounded'>Add Room</button>
    </div>
  )
}
