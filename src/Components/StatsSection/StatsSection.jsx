import React from 'react'
import { PiUsersThreeLight, PiShareNetworkLight, PiHandTapLight, PiCreditCardLight } from "react-icons/pi";

const stats = [
  { icon: PiUsersThreeLight, value: "2,245,341", label: "Members" },
  { icon: PiShareNetworkLight, value: "46,328", label: "Clubs" },
  { icon: PiHandTapLight, value: "828,867", label: "Event Bookings" },
  { icon: PiCreditCardLight, value: "1,926,436", label: "Payments" },
];

const StatsSection = () => {
  return (
    <div className='w-full bg-slate-50 py-14 px-6'>
      <div className='max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10'>

        {/* Left heading */}
        <div className='text-center md:text-left md:-ml-15'>
          <h2 className='text-2xl font-semibold text-[#4D4D4D] leading-snug'>
            Helping a local <br />
            <span className='text-[#4CAF4F]'>business reinvent itself</span>
          </h2>
          <p className='mt-3 text-sm text-[#4D4D4D]'>
            We reached here with our hard work and dedication
          </p>
        </div>

        {/* Right stats grid */}
        <div className='grid grid-cols-2 gap-x-14 gap-y-8'>
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className='flex items-center gap-3'>
              <Icon className='h-8 w-8 text-[#4CAF4F]' />
              <div className='text-left'>
                <p className='text-xl font-bold text-[#4D4D4D]'>{value}</p>
                <p className='text-sm text-[#717171]'>{label}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default StatsSection