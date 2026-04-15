import React from 'react'
import { items } from '../assets/items'

export const Footer = () => {
    return (
        <div className='bg-[#f6f9fc] text-gray-500/80 px-6 md:px-16 lg:px-24 xl:px-32 pt-8'>
            <div className='flex flex-wrap items-center justify-between gap-12 md:gap-6'>
                <div className='max-w-80'>
                    <img src={items.logo} alt='' className='h-7 invert mb-4 opacity-80 md:h-9' />
                    <p className='text-sm'>Discover the worid's most extraordinary places to stay from boutique hotels to luxury villas and private islands</p>
                    <div className='flex items-center gap-3 mt-4'>
                        <img src={items.instagram_icon} alt='Instagram-icon' className='w-6' />
                        <img src={items.linkendin_icon} alt='Linkendin-icon' className='w-6' />
                        <img src={items.facebook_icon} alt='Facebook-icon' className='w-6' />
                        <img src={items.twitter_icon} alt='Twitter-icon' className='w-6' />
                    </div>
                </div>

                <div>
                    <p className='text-lg text-gray-800'>COMPANY</p>
                    <ul className='flex flex-col gap-2 mt-3 text-sm'>
                        <li><a href='#'>About</a></li>
                        <li><a href='#'>Blog</a></li>
                        <li><a href='#'>careers</a></li>
                        <li><a href='#'>Press</a></li>
                        <li><a href='#'>Patners</a></li>

                    </ul>
                </div>

                 <div>
                    <p className='text-lg text-gray-800'>SUPPORT</p>
                    <ul className='flex flex-col gap-2 mt-3 text-sm'>
                        <li><a href='#'>Help Center</a></li>
                        <li><a href='#'>Safety Information</a></li>
                        <li><a href='#'>Cancellation options</a></li>
                        <li><a href='#'>Contact Us</a></li>
                        <li><a href='#'>Accessibility</a></li>

                    </ul>
                </div>

                <div className='max-w-80'>
                    <p className='text-lg text-gray-800'>Stay Updated</p>
                    <p className='mt-3 text-sm'>Subscribe to our newsletter for inspiration and special offers</p>
                    <div className='flex items-center mt-4'>
                        <input type='' placeholder='Your email' className='bg-white rounded-1 border border-gray-400 px-3 outline-none h-9'/>
                        <button>
                            <img src={items.arrow} alt='' className='w-3.5 invert'/>
                        </button>

                    </div>
                </div>
                </div>
          
            <hr className='border-gray-300 mt-8'/>
            <div className='flex flex-col items-center justify-between gap-2 md:flex-row py-5'>
                <p>© {new Date().getFullYear()}  <a href='https://prebuiltui.com"'></a>quickstay All rights reserved.</p>
                <ul className='flex items-center gap-4'>
                    <li><a href='#'>Privecy</a></li>
                    <li><a href='#'>Term</a></li>
                    <li><a href='#'>Sitemap</a></li>
                </ul>

            </div>
           

        </div>
    )
}
