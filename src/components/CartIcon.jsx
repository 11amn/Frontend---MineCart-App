import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function CartIcon() {

  const { cartItems } = useContext(CartContext);

  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <Link to="/cart" className="relative">

      <span className="text-white text-lg">🛒</span>

      {totalItems > 0 && (
        <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 rounded-full">
          {totalItems}
        </span>
      )}

    </Link>
  );
}

export default CartIcon;