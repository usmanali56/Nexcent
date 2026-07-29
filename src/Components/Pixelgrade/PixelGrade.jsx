import React from 'react'
import img from '../../assets/landing-img.png'

const PixelGrade = () => {
  return (
    <div className='w-full bg-white py-10 px-6'>
      <div className='max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-10'>

        <div className='w-full md:w-1/2 flex justify-center md:justify-start md:ml-8'>
          <img src={img} alt="" className='w-full max-w-xs md:max-w-sm' />
        </div>

        <div className='w-full md:w-1/2 flex justify-center md:justify-end '>
          <div className='max-w-md text-center md:text-left  md:mr-20'>
            <h2 className='text-2xl sm:text-3xl font-semibold text-[#4D4D4D] leading-snug'>
              The unseen of spending three years at Pixelgrade
            </h2>
            <p className='mt-4 text-sm text-[#717171] leading-relaxed'>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut
              perspiciatis unde omnis iste natus error sit voluptatem
              accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
              quae ab illo inventore veritatis.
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

export default PixelGrade