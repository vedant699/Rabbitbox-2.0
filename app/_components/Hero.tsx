import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

function Hero() {
  return (
    <div className='w-full relative h-screen overflow-hidden'>
      <img
        src='/hero.gif'
        alt='hero animation'
        className='w-full h-full object-cover absolute inset-0'
      />

      <div className='absolute inset-0 flex flex-col items-center justify-center text-center p-4'>
        <h2 className='font-bold text-7xl font-game text-white drop-shadow-lg'>Start Your</h2>
        <h2 className='font-bold text-8xl font-game text-yellow-400 drop-shadow-md'>Coding Journey</h2>
        <h2 className='mt-5 font-game text-3xl'>Beginner friendly coding courses and projects</h2>
        <Button className='font-game text-3xl p-5 mt-7' variant={'pixel'}>Get Started</Button>
      </div>
    </div>
  )
}

export default Hero
