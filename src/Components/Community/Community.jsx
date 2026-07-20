import React from 'react'
import { FaUsers, FaBuilding, FaProjectDiagram } from "react-icons/fa";

const cards = [
  {
    icon: FaUsers,
    title: "Membership Organisations",
    description:
      "Our membership management software provides full automation of membership renewals and payments",
  },
  {
    icon: FaBuilding,
    title: "National Associations",
    description:
      "Our membership management software provides full automation of membership renewals and payments",
  },
  {
    icon: FaProjectDiagram,
    title: "Clubs And Groups",
    description:
      "Our membership management software provides full automation of membership renewals and payments",
  },
];

const Community = () => {
  return (
    <div className='w-full bg-white py-16 px-4'>
      <div className='max-w-5xl mx-auto text-center'>
        <h2 className='text-3xl md:text-[2.25rem] font-bold text-slate-800 leading-tight'>
          Manage your entire community
          <br />
          in a single system
        </h2>
        <p className='mt-4 text-sm text-slate-500'>
          Who is Nextcent suitable for?
        </p>

        <div className='mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6'>
          {cards.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className='rounded-xl bg-white px-6 py-8 shadow-md hover:shadow-lg transition-shadow'
            >
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-50">
                <Icon className="h-6 w-6 text-emerald-300" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-500">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Community