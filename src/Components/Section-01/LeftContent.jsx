import React from 'react'
import Hero from './Hero'
import Arrow from './Arrow'

export const LeftContent = () => {
  return (
    <div className='h-full flex flex-col justify-between pb-6'>
        <Hero />
        <Arrow />
    </div>
  )
}