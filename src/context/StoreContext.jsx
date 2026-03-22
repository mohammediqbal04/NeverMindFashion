import React, { createContext } from 'react'
import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';


export const StoreContext = createContext();
  export const StoreProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
      const savedCArt = localStorage.getItem('cartItems');
      return savedCArt ? JSON.parse(savedCArt) : [];
    });

    useEffect(() => {
      localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product) => {
      setCartItems((prev) => {
        const existingItem = prev.find((item) => item.id === product.id);

        if (existingItem) {
          return prev.map((item) => 
            item.id === product.id 
              ? { ...item, quantity: item.quantity + 1}
              : item
          );
        }
        toast.success('Product added to cart!');
        return [...prev, { ...product, quantity: 1 }];
      })
    };

    // Increase quantity
    const increaseQuantity = (id) => {
      setCartItems((prev) =>
        prev.map((item) => 
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    };

    // Decrease quantity
    const decreaseQuantity = (id) => {
      setCartItems((prev)=> 
        prev.map((item) => 
          item.id === id ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0) 
      )
    }

    // Remove from cart
    const removeFromCart = (id) => {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
    };

  return (
    <StoreContext.Provider value={{ cartItems, addToCart, increaseQuantity, decreaseQuantity, removeFromCart }}>
      {children}
    </StoreContext.Provider>
  )
}

