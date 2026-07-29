import React from 'react'
import img from '../../assets/pana.png'

const Design = () => {
  return (
    <div className='w-full bg-white py-10 px-6'>
      <div className='max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-10'>

        <div className='w-full md:w-1/2 flex justify-center md:justify-start md:ml-4'>
          <img src={img} alt="" className='w-full max-w-xs md:max-w-sm' />
        </div>

        <div className='w-full md:w-1/2 flex justify-center md:justify-end'>
          <div className='max-w-md text-center md:text-left md:mr-20'>
            <h2 className='text-2xl sm:text-3xl font-semibold text-[#4D4D4D] leading-snug'>
              How to design your site footer like we did
            </h2>
            <p className='mt-4 text-sm text-[#717171] leading-relaxed'>
              Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor,
              augue nec tincidunt molestie, massa nunc varius arcu, at scelerisque elit erat a magna.
              Donec quis erat at libero ultrices mollis. In hac habitasse platea dictumst. Vivamus vehicula leo dui, at porta
              nisi facilisis finibus. In euismod augue vitae nisi ultricies, non aliquet urna tincidunt. Integer
              in nisi eget nulla commodo faucibus efficitur quis massa. Praesent felis est
              , finibus et nisi ac, hendrerit venenatis libero. Donec consectetur faucibus ipsum id gravida.
            </p>
            <button className='mt-6 bg-[#4caf4f] hover:bg-emerald-700 text-white text-sm font-medium px-6 py-3 rounded-md transition-colors'>
              Learn More
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Design