import React from 'react'
import logo1 from '../../assets/Logo (1).png'
import logo2 from '../../assets/Logo (2).png'
import logo3 from '../../assets/Logo (3).png'
import logo4 from '../../assets/Logo (6).png'
import logo5 from '../../assets/Logo (4).png'
import logo6 from '../../assets/Logo (5).png'

const ClientSection = () => {
  return (
    <div className='bg-[#FFFFFf] w-full py-16 px-6 sm:px-12 lg:px-20'>
        <div className='max-w-6xl mx-auto text-center'>
<h2 className='text-2xl sm:text-3xl text-[#4D4D4D] font-semibold'>
Our Clients
</h2>
<p className='mt-3 text-[#717171] text-sm sm:text-base'>
We have been working with some Fortune 500+ clients
</p>
<div className='mt-12 grid grid-cols-3 sm:flex sm:flex-wrap lg:flex-nowrap items-center justify-items-center sm:justify-center gap-x-8 sm:gap-x-16 lg:gap-x-45 gap-y-8'>
  <img src={logo1} alt="" className='h-5 sm:h-7 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300 opacity-80 hover:opacity-100'/>
  <img src={logo2} alt="" className='h-5 sm:h-7w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300 opacity-80 hover:opacity-100'/>
  <img src={logo3} alt="" className='h-5 sm:h-7 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300 opacity-80 hover:opacity-100'/>
  <img src={logo4} alt="" className='h-5 sm:h-7 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300 opacity-80 hover:opacity-100'/>
  <img src={logo5} alt="" className='h-5 sm:h-7 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300 opacity-80 hover:opacity-100'/>
  <img src={logo6} alt="" className='h-5 sm:h-7 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300 opacity-80 hover:opacity-100'/>
</div>
        </div>
      
    </div>
  )
}

export default ClientSection
