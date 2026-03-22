import React from 'react'
import InstagramIcon from '@mui/icons-material/Instagram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import FacebookIcon from '@mui/icons-material/Facebook';

const Footer = () => {
  return (
    <div className='md:flex-col text-white mt-10 bg-neutral-900 overflow-x-hidden'>
      <div className='md:px-5 md:flex'>
        <div className='px-5 md:px-20 py-10'>
          <h2 className='font-medium text-lg mb-5'>Quick Links</h2>
          <p className='text-sm font-medium text-neutral-500 mb-3'>Home</p>
          <p className='text-sm font-medium text-neutral-500 mb-3'>Shop</p>
          <p className='text-sm font-medium text-neutral-500 mb-3'>About</p>
          <p className='text-sm font-medium text-neutral-500'>Contact</p>
        </div>
        <div className='px-5 md:px-20 md:py-10'>
          <h2 className='font-medium text-lg mb-5'>Quick Links</h2>
          <p className='text-sm font-medium text-neutral-500 mb-3'>Home</p>
          <p className='text-sm font-medium text-neutral-500 mb-3'>Shop</p>
          <p className='text-sm font-medium text-neutral-500 mb-3'>About</p>
          <p className='text-sm font-medium text-neutral-500 mb-3'>Contact</p>
        </div>
        <div className='max-sm:mt-10 px-5 md:px-20 md:py-10'>
          <h2 className='font-medium text-lg mb-5'>Quick Links</h2>
          <p className='text-sm font-medium text-neutral-500 mb-3'>Search</p>
        </div>    
        <div className='max-sm:mt-10 px-5 md:px-20 md:py-10 flex flex-col md:flex-row md:items-center gap-3'>
          <h2 className='font-medium text-lg mb-5'>Write to us</h2>
          <p className='text-sm font-medium text-neutral-500 mb-3'>Share your lovable feedbacks and suggestions with us!</p>
          <input type="text" placeholder='Enter your email' className='p-3 text-sm border border-white text-white bg-neutral-800 flex-1' />
          <button className='p-3 text-black w-30 bg-white cursor-pointer'>Submit</button>
        </div>      
      </div>

      <div className='text-center py-10 border-b border-neutral-700'>
        <InstagramIcon className='mx-2 cursor-pointer' />
        <WhatsAppIcon className='mx-2 cursor-pointer' />
        <FacebookIcon className='mx-2 cursor-pointer' />
      </div>
      <p className='text-center text-sm font-medium text-neutral-500 py-5'>© 2026 Designed and Developed by Your Mohammed Iqbal.</p>
    </div>
  )
}

export default Footer
