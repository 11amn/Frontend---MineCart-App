import React, { useEffect, useState, useContext } from "react";
import axiosInstance from "../api/axiosConfig";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const CustomerHome = () => {

  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const navigate = useNavigate();

  const { addToCart, fetchCart, cartItems } = useContext(CartContext);

  const categories = [
    "Shirts",
    "Pants",
    "Accessories",
    "Mobiles",
    "Mobile Accessories",
  ];

  const cartCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // Fetch Products
  const fetchProducts = async (category = "") => {

    try {

      const response = await axiosInstance.get("/api/products", {
        params: { category },
      });

      const data = response.data;

      if (Array.isArray(data)) {
        setProducts(data);
      }
      else if (Array.isArray(data.products)) {
        setProducts(data.products);
      }
      else {
        setProducts([]);
      }

    } catch (error) {

      console.error("Error fetching products:", error);

      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    }
  };

  // Add To Cart
  const handleAddToCart = async (productId) => {

    try {

      await addToCart(productId);

      // refresh cart context
      fetchCart();

    } catch (error) {
      console.error("Add to cart failed", error);
    }

  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    fetchProducts(category);
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* NAVBAR */}
      <nav className="bg-cyan-600 text-white p-4 flex justify-between items-center">

        <div className="flex gap-4">

          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`hover:underline ${
                selectedCategory === cat ? "font-bold underline" : ""
              }`}
            >
              {cat}
            </button>
          ))}

        </div>

        <div className="flex items-center gap-6">

          <button
            onClick={() => navigate("/cart")}
            className="font-semibold hover:underline"
        >
            🛒 Cart ({cartCount})
          </button>

          <button
            onClick={handleLogout}
            className="bg-white text-cyan-600 px-3 py-1 rounded"
          >
            Logout
          </button>

        </div>

      </nav>

      {/* PRODUCTS */}
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {!Array.isArray(products) || products.length === 0 ? (
          <p>No products found.</p>
        ) : (

          products.map((product) => (

            <div
              key={product.product_id || product.productId}
              className="bg-white shadow rounded p-4 flex flex-col"
            >

              <img
                src={product.images?.[0] || product.imageUrl || ""}
                alt={product.name}
                className="w-full h-56 object-contain bg-gray-100"
              />

              <h3 className="text-lg font-bold mt-2">
                {product.name}
              </h3>

              <p className="text-gray-600 flex-grow">
                {product.description}
              </p>

              <p className="text-cyan-600 font-semibold mt-2">
                ₹{product.price}
              </p>

              <button
                onClick={() => handleAddToCart(product.product_id || product.productId)}
                className="mt-3 bg-cyan-600 text-white py-2 rounded hover:bg-cyan-700 transition"
              >
                Add To Cart
              </button>

            </div>

          ))

        )}

      </div>

    </div>
  );
};

export default CustomerHome;