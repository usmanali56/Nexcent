import React from 'react'

const CtaSection = () => {
  return (
    <div className='w-full bg-slate-50 py-16 px-6'>
      <div className='max-w-3xl mx-auto text-center'>
        <h2 className='text-3xl md:text-4xl font-bold text-slate-800 leading-snug'>
          Pellentesque suscipit
          <br />
          fringilla libero eu.
        </h2>

        <button className='mt-6 inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-6 py-3 rounded-md transition-colors'>
          Get a Demo <span>→</span>
        </button>
      </div>
    </div>
  )
}

export default CtaSection