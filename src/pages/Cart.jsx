import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { StoreContext } from '../context/StoreContext';
import DeleteIcon from '@mui/icons-material/Delete';

const Cart = () => {
  const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart } =
    useContext(StoreContext);

  const navigate = useNavigate();

  // Total Calculation
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="text-white">
      <h1 className="max-md:text-center text-2xl px-10 font-bold my-10">
        Your Cart
      </h1>

      {cartItems.length === 0 ? (
        <div className="text-center mt-20">
          <p className="font-medium text-3xl">Your cart is empty.</p>
          <button
            className="mt-10 border p-3 w-60 hover:bg-white hover:text-black cursor-pointer"
            onClick={() => navigate('/')}
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          {/* Header */}
          <div className="text-xs text-neutral-500 flex justify-around py-5">
            <p>PRODUCT</p>
            <p>QUANTITY</p>
            <p>PRICE</p>
          </div>

          {/* Items */}
          {cartItems.map((items) => (
            <div key={items.id}>
              <div className="mt-5 border-b border-neutral-500 py-5 flex justify-around">
                <div className="flex space-x-3">
                  <img
                    src={items.image}
                    alt={items.name}
                    className="h-30 object-cover"
                  />
                  <div className="flex flex-col justify-center space-y-3">
                    <h2 className="text-md font-medium">{items.name}</h2>
                    <p className="text-neutral-500">$ {items.price}</p>
                  </div>
                </div>

                {/* Quantity */}
                <div className="flex items-center gap-5">
                  <div className="flex items-center px-4 justify-between border border-neutral-500 h-10 w-30">
                    <button
                      onClick={() => decreaseQuantity(items.id)}
                      className="text-3xl font-semibold"
                    >
                      -
                    </button>
                    <p>{items.quantity}</p>
                    <button
                      onClick={() => increaseQuantity(items.id)}
                      className="text-2xl font-semibold"
                    >
                      +
                    </button>
                  </div>

                  <DeleteIcon
                    onClick={() => removeFromCart(items.id)}
                    className="cursor-pointer"
                  />
                </div>

                {/* Price */}
                <div className="flex items-center">
                  <p>$ {items.price * items.quantity}</p>
                </div>
              </div>
            </div>
          ))}

          {/* ✅ Total Section (FIXED POSITION) */}
          <div className="mt-20 flex flex-col items-center">
            <p className="text-lg font-medium">
              Estimated Total:
              <span className="text-neutral-500"> $ {total}.00 </span>
            </p>
            <p className="mt-5 text-sm text-neutral-500">
              Taxes, discounts and shipping calculated at checkout.
            </p>
            <button
              className="mt-10 border p-3 w-60 hover:bg-white hover:text-black cursor-pointer"
              onClick={() => navigate('/checkout')}
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;