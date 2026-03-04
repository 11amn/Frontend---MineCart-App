import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="bg-white shadow rounded p-4 flex flex-col items-center">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="h-40 object-cover"
      />
      <h2 className="mt-4 font-semibold">{product.name}</h2>
      <p className="text-gray-600">₹ {product.price}</p>

      <button
        onClick={() => addToCart(product.id)}
        className="mt-3 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;