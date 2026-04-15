import React from 'react'
import { Hero } from '../Components/Hero'
import { FeatureDestination } from '../Components/FeatureDestination'
import { ExclusiveOffer } from '../Components/ExclusiveOffer'
import { Testimonials } from '../Components/Testimonials'
import { NewsLetter } from '../Components/NewsLetter'


export const Home = () => {
  return (
    <>
    <div>
        <Hero />
        <FeatureDestination />
        <ExclusiveOffer />
        <Testimonials />
        <NewsLetter />
        
      
    </div>
    </>
  )
}
