import { useContext, useMemo } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {

  const { cartItems, removeFromCart } = useContext(CartContext);

  const subtotal = useMemo(() => {

    return cartItems.reduce(
      (sum, item) => sum + (item.price_per_unit || item.price) * item.quantity,
      0
    );

  }, [cartItems]);

  const shipping = 370;
  const total = subtotal + shipping;

  if (!cartItems || cartItems.length === 0) {

    return (
      <div className="p-10 text-center text-xl">
        Your Cart is Empty. Add some items to get started!
      </div>
    );

  }

  return (

    <div className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-6">
        Your Cart
      </h1>

      <div className="grid grid-cols-3 gap-6">

        {/* CART ITEMS */}
        <div className="col-span-2">

          {cartItems.map((item) => (

            <div
              key={item.product_id || item.productId}
              className="bg-white p-4 shadow mb-4 flex items-center justify-between"
            >

              <div className="flex items-center gap-4">

                <img
                  src={item.image_url || ""}
                  alt={item.name}
                  className="w-20 h-20 object-contain"
                />

                <div>

                  <h2 className="font-semibold">
                    {item.name}
                  </h2>

                  <p>
                    ₹ {item.price_per_unit || item.price}
                  </p>

                  <p>
                    Qty: {item.quantity}
                  </p>

                </div>

              </div>

              <button
                onClick={() => removeFromCart(item.product_id || item.productId)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Remove
              </button>

            </div>

          ))}

        </div>

        {/* ORDER SUMMARY */}
        <div className="bg-white p-6 shadow h-fit">

          <h2 className="text-xl font-bold mb-4">
            Order Summary
          </h2>

          <p>
            Subtotal: ₹ {subtotal}
          </p>

          <p>
            Shipping: ₹ {shipping}
          </p>

          <hr className="my-2" />

          <p className="font-bold">
            Total: ₹ {total}
          </p>

          <button className="mt-4 w-full bg-cyan-600 text-white py-2 rounded hover:bg-cyan-700">
            Checkout
          </button>

        </div>

      </div>

    </div>

  );
}

export default Cart;