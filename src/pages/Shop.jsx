import React from 'react'
import { useContext, useState } from 'react';
import { StoreContext } from '../context/StoreContext';
import assets from '../assets/assets';

const Shop = () => {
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
  const [ searchItem, setSearchItem ] = useState('');

  const handleSearch = (e) => {
    setSearchItem(e.target.value);
  }

  return (
    <div className='mt-10 text-white'>
      <div className='px-5 md:px-20'>
        <h1 className='text-3xl font-bold' style={{ fontFamily: "Catamaran, sans-serif" }}>Products</h1>
      </div>

      <div className='flex justify-center px-5'>
        <input type='search' placeholder='Search products...' className='w-150 px-4 py-2 mt-5 bg-neutral-900 border border-neutral-500 text-white focus:outline-none' onChange={handleSearch} />
      </div>

      <div>
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-5 px-5 md:px-20 mt-10'>
          {products.filter((item) => item.name.toLowerCase().includes(searchItem.toLowerCase())).map((item) => (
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

export default Shop
