import React from 'react'
import Image from 'next/image'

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
        <h2 className='font-semibold text-2xl text-white drop-shadow-md'>Coding Journey</h2>
        <button className='mt-4 px-6 py-3 bg-blue-500 text-white font-bold rounded-md hover:bg-blue-600 transition-colors'>
          GET STARTED
        </button>
      </div>
    </div>
  )
}

export default Hero
