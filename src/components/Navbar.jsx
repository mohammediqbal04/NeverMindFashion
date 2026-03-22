import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBars, FaTimes, } from "react-icons/fa";
import { FiSearch, FiShoppingCart, FiUser } from "react-icons/fi";
import assets from "../assets/assets";


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => setIsOpen(false);

  const navigate = useNavigate();

  const handleNavigate = (path) => {
    navigate(path);
    handleClose();
  };


  return (
    <div className=' text-white'>
      {/* nav1 */}
      <div className='flex justify-center h-8 bg-neutral-900 border-neutral-500 border-b'>
        <p className='font-medium text-xs p-2' style={{ fontFamily: "Catamaran, sans-serif" }}>LIMITED RELEASES. EXCLUSIVE DROPS. ELEGANCE IS NOW LIVE.</p>
      </div>

      {/* nav2 */}
      <div className='flex justify-around items-center px-6 py-7'>

        {/* Hamburger Menu */}
        <div className='md:hidden text-lg cursor-pointer' onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        {/* Desktop Menu */}
        <div className='hidden md:flex gap-5' style={{ fontFamily: "Catamaran, sans-serif" }}>
          <p className='cursor-pointer' onClick={() => navigate('/')}>Home</p>
          <p className='cursor-pointer' onClick={() => navigate('/shop')}>Shop</p>
          <p className='cursor-pointer' onClick={() => navigate('/about')}>About</p>
          <p className='cursor-pointer' onClick={() => navigate('/contact')}>Contact</p>
        </div>

        {/* Logo */}
        <img src={assets.logo} alt="Logo" onClick={() => navigate('/')} className='h-8 cursor-pointer' />

        {/* right icons */}
        <div className='flex space-x-4 text-lg cursor-pointer'>
          <FiShoppingCart onClick={() => navigate('/cart')}/>
          <FiUser />
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className='md:hidden h-200 bg-black p-5 px-10 space-y-10' style={{ fontFamily: "Catamaran, sans-serif" }}>
          <p className='cursor-pointer' onClick={() => handleNavigate('/')}>Home</p>
          <p className='cursor-pointer' onClick={() => handleNavigate('/shop')}>Shop</p>
          <p className='cursor-pointer' onClick={() => handleNavigate('/about')}>About</p>
          <p className='cursor-pointer' onClick={() => handleNavigate('/contact')}>Contact</p>
        </div>
      )}

    </div>
  )
}

export default Navbar
