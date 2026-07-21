import React from 'react'
import img from '../../assets/image 9.png'
import img1 from '../../assets/star.png'
import img2 from '../../assets/Logo (2).png'
import img3 from '../../assets/Logo (6).png'
import img4 from '../../assets/Logo (3).png'
import img5 from '../../assets/Logo (4).png'
import { Link } from 'react-router-dom'
const TestimonialSection = () => {
  return (
    <div className='w-full bg-slate-50 py-14 px-6'>
      <div className='max-w-5xl mx-auto flex flex-col md:flex-row items-start gap-30'>

        {/* Left image */}
        <div className='w-full md:w-64 flex-shrink-0'>
          <img
            src={img}
            alt=""
            className='w-64 h-64 object-cover  '
          />
        </div>

        {/* Right content */}
        <div className='flex-1'>
          <p className='text-sm text-[#717171] leading-relaxed'>
            Maecenas dignissim justo eget nulla rutrum molestie. Maecenas
            lobortis sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu
            enim metus. Vivamus sed libero ornare, tristique quam in, gravida
            enim. Nullam ut molestie arcu, at hendrerit elit. Morbi laoreet
            elit at ligula molestie, nec molestie mi blandit. Suspendisse
            cursus tellus sed augue ultrices, quis tristique nulla sodales.
            Suspendisse eget lorem eu turpis vestibulum pretium. Suspendisse
            potenti. Quisque malesuada enim sapien, vitae placerat ante
            feugiat eget. Quisque vulputate odio neque, eget efficitur libero
            condimentum id. Curabitur id nibh id sem dignissim finibus ac sit
            amet magna.
          </p>

          <p className='mt-4 font-semibold text-[#4CAF4F]'>Tim Smith</p>
          <p className='text-sm text-[#89939E]'>British Dragon Boat Racing Association</p>

          {/* Logos row */}
          <div className='mt-6 flex items-center gap-6'>
            {/* Replace these with your actual client logo images/svgs */}
            <img src={img1}  className='h-6 w-auto opacity-80' />
            <img src={img2}  className='h-6 w-auto opacity-80' />
            <img src={img3}  className='h-6 w-auto opacity-80' />
            <img src={img4}  className='h-6 w-auto opacity-80' />
            <img src={img5}  className='h-6 w-auto opacity-80' />
           
            <Link to="/" className='ml-2 flex items-center gap-1 text-[#4CAF4F] text-sm font-medium hover:underline'>
              Meet all customers <span>→</span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  )
}

export default TestimonialSection