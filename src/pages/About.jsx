import React from 'react'
import assets from "../assets/assets";

const About = () => {
  return (
    <div className='text-white'>
      {/* Mission Vision Section */}
      <div className="flex flex-col md:flex-row items-center justify-center mt-10 gap-10 px-5 md:px-20">
        <div className='max-sm:order-2'>
          <h2 className='text-3xl font-medium'>Our Mission</h2>
          <p className='mt-5 w-90 text-sm font-medium text-neutral-500'>Redefine modern fashion by creating bold, high-quality pieces that empower individuality and confidence. We focus on craftsmanship, innovation, and timeless design to deliver collections that stand out and make a statement.
          </p>
          <button className='mt-10 p-3 text-black w-30 bg-white cursor-pointer'>Learn More</button>
        </div>
        <div>
          <img src={assets.mission} alt="Mission"  className='max-sm:order-1 h-95'/>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center mt-15 gap-10 px-5 md:px-20">
        <div className='order-1'>
          <h2 className='text-3xl font-medium'>Our Vision</h2>
          <p className='mt-5 w-90 text-sm font-medium text-neutral-500'>Redefine modern fashion by creating bold, high-quality pieces that empower individuality and confidence. We focus on craftsmanship, innovation, and timeless design to deliver collections that stand out and make a statement.
          </p>
          <button className='mt-10 p-3 text-black w-30 bg-white cursor-pointer'>Learn More</button>
        </div>
        <div>
          <img src={assets.vision} alt="Vision"  className='order-2 h-95'/>
        </div>
      </div>    
    </div>
  )
}

export default About
