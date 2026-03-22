import React from 'react'
import { useContext } from 'react';
import { StoreContext } from '../context/StoreContext';
import assets from '../assets/assets';

const TopProducts = () => {
  const products = [
    {
      id: 1,
      name: 'Blue Zipper Hoodie',
      image: assets.topproduct1,
      price: 199
    },
    {
      id: 2,
      name: 'Relaxed Floral Shirt',
      image: assets.topproduct2,
      price: 299
    },
    {
      id: 3,
      name: 'Oversized Tshirt',
      image: assets.topproduct3,
      price: 399
    },
    {
      id: 4,
      name: 'Bomber Jacket',
      image: assets.topproduct4,
      price: 499
    }
  ];

  const { addToCart } = useContext(StoreContext);

  return (
    <div className='mt-10'>
      <div className='text-center'>
        <h1 className='text-3xl font-bold' style={{ fontFamily: "Catamaran, sans-serif" }}>Top Products</h1>
        <p className='text-neutral-500 font-medium text-xs px-10 md:text-sm md:px-110 mt-5'>LUXURY STAPLES FOR THE MODERN DISRUPTOR. PRECISION-TAILORED PIECES THAT BREAK CONVENTION AND REDEFINE PRESENCE. THIS ISN’T JUST FASHION—IT’S A STATEMENT.</p>
      </div>

      <div>
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-5 px-5 md:px-20 mt-10'>
          {products.map((item) => (
            <div key={item.id}>
              <img src = {item.image} alt={item.name} className='w-full h-65 md:h-85 object-cover' />
              <h2 className='text-lg font-semibold mt-2'>{item.name}</h2>
              <p className='text-neutral-500 text-sm font-medium'>$ {item.price}</p>
              <button onClick={() => addToCart(item)} className='mt-2 px-4 py-2 bg-white text-black cursor-pointer' style={{ fontFamily: "Catamaran, sans-serif" }}>Add to Cart</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TopProducts
