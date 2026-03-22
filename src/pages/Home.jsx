import React from 'react'
import assets from "../assets/assets";
import { useNavigate } from 'react-router-dom';
import Marquee from "react-fast-marquee";
import TopProducts from '../components/TopProducts';
import ReportGmailerrorredIcon from '@mui/icons-material/ReportGmailerrorred';
import RedeemIcon from '@mui/icons-material/Redeem';


const Home = () => {
  console.log(Marquee);
  const navigate = useNavigate();

return (
    <section className="w-full mt-15 bg-black text-white flex flex-col items-center justify-center overflow-x-hidden">
      
      {/* Top Text */}
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">
          LIMITED RELEASES
        </h1>

        <p className="text-sm md:text-lg text-gray-300 mb-6">
          Exclusive drops. Premium collections. Elevate your style.
        </p>

        <button className="bg-white text-black p-3 w-30 cursor-pointer hover:bg-gray-300 transition" onClick={() => navigate('/shop')}>
          Shop Now
        </button>
      </div>

      {/* Images Row */}
      <Marquee.default speed={50} pauseOnHover={true} gradient={false}>
        <img src={assets.hero1} alt="left" className="w-48 mx-6 md:w-72" />
        <img src={assets.hero2} alt="right" className="w-48 mx-6 md:w-72" />
        <img src={assets.hero3} alt="right" className="w-48 mx-6 md:w-72" />
        <img src={assets.hero5} alt="right" className="w-48 h-60 mx-6 md:h-90 md:w-72" />
        <img src={assets.hero6} alt="right" className="w-48 h-60 mx-6 md:h-90 md:w-72" />
      </Marquee.default>

      {/* Top Products */}
      <TopProducts />

      {/* News Marquee Section */}
      <Marquee.default speed={20} pauseOnHover={true} gradient={false} direction="right" className="bg-neutral-900 py-3 mt-10">
        <div>
          <ReportGmailerrorredIcon className="text-8xl mx-2" />
          <span className="font-medium text-sm" style={{ fontFamily: "Catamaran, sans-serif" }}>
            NEW ARRIVAL
          </span>
        </div>
        <div className='mx-10'>
          <ReportGmailerrorredIcon className="text-8xl mx-2" />
          <span className="font-medium text-sm" style={{ fontFamily: "Catamaran, sans-serif" }}>
            LIMITED EDITION
          </span>
        </div>
        <div className=''>
          <ReportGmailerrorredIcon className="text-8xl mx-2" />
          <span className="font-medium text-sm" style={{ fontFamily: "Catamaran, sans-serif" }}>
            SHOP NOW
          </span>
        </div>
        <div className='ml-10'>
          <ReportGmailerrorredIcon className="text-8xl mx-2" />
          <span className="font-medium text-sm" style={{ fontFamily: "Catamaran, sans-serif" }}>
            NEW ARRIVAL
          </span>
        </div>
        <div className='mx-10'>
          <ReportGmailerrorredIcon className="text-8xl mx-2" />
          <span className="font-medium text-sm" style={{ fontFamily: "Catamaran, sans-serif" }}>
            LIMITED EDITION
          </span>
        </div>
        <div className=''>
          <ReportGmailerrorredIcon className="text-8xl mx-2" />
          <span className="font-medium text-sm" style={{ fontFamily: "Catamaran, sans-serif" }}>
            SHOP NOW
          </span>
        </div>  
        <div className='ml-10'>
          <ReportGmailerrorredIcon className="text-8xl mx-2" />
          <span className="font-medium text-sm" style={{ fontFamily: "Catamaran, sans-serif" }}>
            NEW ARRIVAL
          </span>
        </div>
        <div className='mx-10'>
          <ReportGmailerrorredIcon className="text-8xl mx-2" />
          <span className="font-medium text-sm" style={{ fontFamily: "Catamaran, sans-serif" }}>
            LIMITED EDITION
          </span>
        </div>
        <div className=''>
          <ReportGmailerrorredIcon className="text-8xl mx-2" />
          <span className="font-medium text-sm" style={{ fontFamily: "Catamaran, sans-serif" }}>
            SHOP NOW
          </span>
        </div>              
      </Marquee.default>

      {/* Mission Vision Section */}
      <div className="flex flex-col md:flex-row items-center justify-center mt-10 gap-10 px-5 md:px-20">
        <div className='max-sm:order-2'>
          <h2 className='text-3xl font-medium'>Our Mission</h2>
          <p className='mt-5 w-full md:w-90 text-sm font-medium text-neutral-500'>Redefine modern fashion by creating bold, high-quality pieces that empower individuality and confidence. We focus on craftsmanship, innovation, and timeless design to deliver collections that stand out and make a statement.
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
          <p className='mt-5 w-full md:w-90 text-sm font-medium text-neutral-500'>Redefine modern fashion by creating bold, high-quality pieces that empower individuality and confidence. We focus on craftsmanship, innovation, and timeless design to deliver collections that stand out and make a statement.
          </p>
          <button className='mt-10 p-3 text-black w-30 bg-white cursor-pointer'>Learn More</button>
        </div>
        <div>
          <img src={assets.vision} alt="Vision"  className='order-2 h-95'/>
        </div>
      </div>

      {/* Footer Banner */}
      <Marquee.default speed={30} pauseOnHover={true} gradient={false} className="mt-15 bg-neutral-900 py-5">
        <div className='flex'>
          <RedeemIcon className="text-8xl mx-5" />
          <p>Free gift on your first purchase!</p>
          <RedeemIcon className="text-8xl mx-5" />
          <p>Free gift on your first purchase!</p>
          <RedeemIcon className="text-8xl mx-5" />
          <p>Free gift on your first purchase!</p>
          <RedeemIcon className="text-8xl mx-5" />
          <p>Free gift on your first purchase!</p>
          <RedeemIcon className="text-8xl mx-5" />
          <p>Free gift on your first purchase!</p>
          <RedeemIcon className="text-8xl mx-5" />
          <p>Free gift on your first purchase!</p>                                                  
        </div>
      </Marquee.default>

      <img src={assets.footerbanner} alt="Footer Banner" className="w-full h-auto" />
    </section>
  )
}

export default Home
