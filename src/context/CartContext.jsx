import { createContext, useState, useEffect } from "react";
import API from "../api/axiosConfig";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {

  const [cartItems, setCartItems] = useState([]);

  const fetchCart = async () => {
    try {

      const res = await API.get("/api/cart/items");

      if (res.data?.cart?.products) {
        setCartItems(res.data.cart.products);
      } else {
        setCartItems([]);
      }

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const addToCart = async (productId) => {

    await API.post("/api/cart/add", {
      productId,
      quantity: 1
    });

    fetchCart();
  };

  const removeFromCart = async (productId) => {

    await API.delete("/api/cart/delete", {
      data: { productId }
    });

    fetchCart();
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        fetchCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};