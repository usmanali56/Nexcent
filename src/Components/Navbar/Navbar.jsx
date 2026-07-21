import React, { useState } from 'react'
import logo from '../../assets/Logo.png'
import { IoMdMenu } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { Link } from 'react-router-dom';

const Navbar = () => {
    const[isOpen, setIsOpen]=useState(false)

    const navLinks=[
        { label:"Home", href:"/" },
        { label:"Features", href:"/features" },
        { label:"Community", href:"/community" },
        { label:"Blog", href:"/blog" },
        { label:"Pricing", href:"/pricing" },
    ]
  return (
    <nav className='w-full bg-[#FFFFFF] border-b border-slate-200 fixed top-0 left-0 z-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
<div className='flex items-center justify-between h-15'>
{/* LOgo */}
<div className='flex-shrink-0 flex gap-2 items-center'>
<Link to="/">
    <img src={logo} alt="" />
</Link>
</div>
{/* Links */}
<div className='hidden md:flex items-center gap-8'>
    <div className='flex items-center gap-6'>
{
    navLinks.map((link)=>(
        <Link key={link.label} to={link.href}
        className='text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors'>

       {link.label} </Link>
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
               <Link key={link.label}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <button className="mt-2 w-full px-4 py-2 rounded-lg bg-[#4CAF4F] text-white text-sm font-medium hover:bg-green-300 transition-colors">
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar