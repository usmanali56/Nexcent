import React from 'react'
import blog1 from '../../assets/card-img1.png'
import blog2 from '../../assets/card-img2.png'
import blog3 from '../../assets/card-img3.png'

const blogs = [
  {
    image: blog1,
    title: "Creating Streamlined Safeguarding Processes with OneRen",
  },
  {
    image: blog2,
    title: "What are your safeguarding responsibilities and how can you manage them?",
  },
  {
    image: blog3,
    title: "Revamping the Membership Model with Triathlon Australia",
  },
];

const BlogSection = () => {
  return (
    <div className='w-full bg-white py-16 px-6'>
      <div className='max-w-5xl mx-auto text-center'>

        <h2 className='text-2xl font-semibold text-[#4D4D4D]'>
          Caring is the new marketing
        </h2>
        <p className='mt-4 max-w-2xl mx-auto text-sm text-[#717171] leading-relaxed'>
          The Nextcent blog is the best place to read about the latest membership
          insights, trends and more. See who's joining the community, read about
          how our community are increasing their membership income and lot's more.
        </p>

        <div className='mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch'>
          {blogs.map(({ image, title }) => (
            <div key={title} className='text-left h-full flex flex-col'>
              <img
                src={image}
                alt={title}
                className='w-full h-44 object-cover rounded-xl'
              />
              <div className='bg-[#F5F7FA] rounded-xl px-5 py-6 -mt-10 mx-3 relative shadow-lg flex-1 flex flex-col justify-between'>
                <h3 className='text-base font-semibold text-[#717171] leading-snug'>
                  {title}
                </h3>

                <a href="#"
                  className='mt-4 inline-flex items-center gap-1 text-[#4CAF4F] text-sm font-medium hover:underline'
                >
                  Readmore <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default BlogSection