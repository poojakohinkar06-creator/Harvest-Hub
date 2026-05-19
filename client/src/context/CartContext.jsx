import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

  // Load cart from localStorage
  const [cart, setCart] = useState(() => {

    const savedCart = localStorage.getItem("cart");

    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Save cart automatically
  useEffect(() => {

    localStorage.setItem("cart", JSON.stringify(cart));

  }, [cart]);

  // Add to cart
  const addToCart = (product) => {

    const productId = product._id || product.id;

    setCart((prev) => {

      const existing = prev.find(
        (item) => (item._id || item.id) === productId
      );

      if (existing) {

        return prev.map((item) =>
          (item._id || item.id) === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...prev,
        {
          ...product,
          quantity: 1,
          id: productId,
        },
      ];
    });
  };

  // Remove from cart
  const removeFromCart = (id) => {

    setCart((prev) =>
      prev.filter((item) => (item._id || item.id) !== id)
    );
  };

  // Clear cart
  const clearCart = () => {

    setCart([]);
    localStorage.removeItem("cart");
  };

  // Total items
  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // Total price
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);