import PropTypes from 'prop-types'
import React,{ createContext, useState, useEffect, useCallback } from 'react'
//initial context
export const CartContext = createContext()

export const CartProvider = ({ children }) => {
    //state management
  const [cartItems, setCartItems] = useState(localStorage.getItem('cartItems') ? JSON.parse(localStorage.getItem('cartItems')) : [])
//cart items related logic
  //1.add to cart
  const addToCart = (item) => {
    const isItemInCart = cartItems.find((cartItem) => cartItem.name === item.name);
    //if item is exist
    console.log(isItemInCart);
    if (isItemInCart) {
       console.log("hi")
      setCartItems(
        cartItems.map((cartItem) =>
          cartItem.name === item.name
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
            )
      );
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1 }]);
    }
  };//add to cart logic
// 2.remove from cart
  const removeFromCart = (item) => {
    const isItemInCart = cartItems.find((cartItem) => cartItem.name === item.name);
    if (isItemInCart.quantity === 1) {
      setCartItems(cartItems.filter((cartItem) => cartItem.id !== item.id));

    } else {
      setCartItems(
        cartItems.map((cartItem) =>
          cartItem.name === item.name
            ? { ...cartItem, quantity: cartItem.quantity - 1 }
            : cartItem
        )
      );
    }
  };//remove items 
//3.delete item from cart
  const removeItemFromCart = (itemname) => {
    const updatedCart = cartItems.filter((item) => item.name !== itemname);
    setCartItems(updatedCart);
  };
// items in the cart(side effect)
  useEffect(() => {
    const data = localStorage.getItem('cartItems');
    if (data) {
      setCartItems(JSON.parse(data));
    }
  }, []);
//no.of items (side effect)
  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]); // Include cartItems as a dependency here

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        removeItemFromCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

CartProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
