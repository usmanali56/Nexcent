import React, { useState } from 'react'
import logo from '../../assets/Logo.png'
import { IoMdMenu } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";

const Navbar = () => {
    const[isOpen, setIsOpen]=useState(false)

    const navLinks=[
        {
            label:"Home",
            href:"#"
        },
        {
            label:"Features",
            href:"#"
        },
         {
            label:"Community",
            href:"#"
        },
        {
            label:"Blog",
            href:"#"
        },
         {
            label:"Pricing",
            href:"#"
        },
    ]
  return (
    <nav className='w-full bg-white border-b border-slate-200 sticky top-0 z-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
<div className='flex items-center justify-between h-15'>
{/* LOgo */}
<div className='flex-shrink-0 flex gap-2 items-center'>
<a href="">
    <img src={logo} alt="" />
</a>
</div>
{/* Links */}
<div className='hidden md:flex items-center gap-8'>
    <div className='flex items-center gap-6'>
{
    navLinks.map((link)=>(
        <a key={link.label} href={link.href}
        className='text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors'>

       {link.label} </a>
    ))
}
    </div>
    <button className='px-6 py-3 rounded-sm bg-green-400 text-white text-sm font-medium hover:bg-green-300 transition-colors cursor-pointer'>
        Register Now
        →
    </button>

</div>
{/* Mobile menu toggle */}
<div className='md:hidden'>
    <button onClick={()=> setIsOpen(!isOpen)} 
    className='p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors' aria-label="Toggle menu">
{isOpen ? <RxCross2 size={22}/> : <IoMdMenu size={23} />
}
    </button>
</div>

</div>
      </div>
      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <div className="px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              
               <a key={link.label}
                href={link.href}
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button className="mt-2 w-full px-4 py-2 rounded-lg bg-[#28cb8b] text-white text-sm font-medium hover:bg-green-300 transition-colors">
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
