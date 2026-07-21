import React from 'react'
import { FaInstagram, FaDribbble, FaTwitter, FaYoutube } from "react-icons/fa";
import { PiPaperPlaneRightLight } from "react-icons/pi";
import logo from  '../../assets/Logo-white.png'
import { Link } from 'react-router-dom';

const companyLinks = ["About us", "Blog", "Contact us", "Pricing", "Testimonials"];
const supportLinks = ["Help center", "Terms of service", "Legal", "Privacy policy", "Status"];
const socials = [FaInstagram, FaDribbble, FaTwitter, FaYoutube];

const Footer = () => {
  return (
    <footer className='w-full bg-slate-800 text-white py-14 px-6'>
      <div className='max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10'>

        {/* Logo + copyright + socials */}
        <div className='col-span-2 md:col-span-1 lg:-ml-8'>
          <div className='flex items-center gap-2'>
            <Link to='/'>
            <img src={logo} alt="" />
            </Link>
          </div>
          <p className='mt-10 text-sm text-slate-400'>
            Copyright © 2020 Landify UI Kit.
            <br />
            All rights reserved
          </p>
          <div className='mt-10 flex items-center gap-3'>
            {socials.map((Icon, i) => (

              <Link key={i}
                to="#"
                className='h-8 w-8 flex items-center justify-center rounded-full bg-slate-700 hover:bg-slate-600 transition-colors'
              >
                <Icon className='h-4 w-4 text-white' />
              </Link>
            ))}
          </div>
        </div>

        {/* Company links */}
        <div>
          <h4 className='font-semibold mb-4'>Company</h4>
          <ul className='space-y-3'>
            {companyLinks.map((link) => (
              <li key={link}>
                <Link to="#" className='text-sm text-slate-400 hover:text-white transition-colors'>
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Support links */}
        <div>
          <h4 className='font-semibold mb-4'>Support</h4>
          <ul className='space-y-3'>
            {supportLinks.map((link) => (
              <li key={link}>
                <Link to="#" className='text-sm text-slate-400 hover:text-white transition-colors'>
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div className='col-span-2 md:col-span-1'>
          <h4 className='font-semibold mb-4'>Stay up to date</h4>
          <div className='flex items-center bg-slate-700 rounded-md overflow-hidden'>
            <input
              type="email"
              placeholder="Your email address"
              className='flex-1 bg-transparent px-4 py-2.5 text-sm text-white placeholder-slate-400 outline-none'
            />
            <button className='px-4 text-slate-300 hover:text-white transition-colors'>
              <PiPaperPlaneRightLight className='h-5 w-5' />
            </button>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer