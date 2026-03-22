import React from 'react'

const Contact = () => {
  return (
    <div className='text-white p-5 md:flex md:flex-col md:items-center'>
      <h2 className='text-2xl font-medium'>Contact Us</h2>
      <div className='max-md:flex max-md:flex-col space-x-10 mt-10'>
        <input type="text" placeholder='Name' className='w-110 border md:w-90 p-2 mt-5 bg-transparent border-neutral-500' />
        <input type="email" placeholder='Email' className='w-110 border md:w-90 p-2  mt-5 bg-transparent border-neutral-500' />
      </div>
      <input type='phonenumber' placeholder='Phone Number' className='w-110 border p-2 md:w-190 mt-5 bg-transparent border-neutral-500' />
      <textarea placeholder='Message' className='w-110 border md:w-190 p-2 mt-5 bg-transparent border-neutral-500' rows={5} />
      <button className='md:w-90 mt-10 border p-3 w-full hover:bg-white hover:text-black cursor-pointer'>Submit</button>
    </div>
  )
}

export default Contact
