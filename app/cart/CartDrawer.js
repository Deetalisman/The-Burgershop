"use client";
import { useState } from "react";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import { FiPlus, FiMinus, FiTrash2 } from "react-icons/fi";
import { useCart } from "../context/CartContext";

function CartDrawer({ open, onClose }) {
  const { items, updateQty, removeFromCart, clearCart, totalItems, totalPrice } =
    useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  function handleCheckout() {
    setOrderPlaced(true);
    clearCart();
    setTimeout(() => {
      setOrderPlaced(false);
      onClose();
    }, 2500);
  }

  return (
    <div
      className={`fixed inset-0 z-50 transition-all duration-300 ${
        open ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black transition-opacity duration-300 ${
          open ? "opacity-50" : "opacity-0"
        }`}
      />

      {/* Panel */}
      <aside
        className={`absolute right-0 top-0 h-full w-[90%] max-w-md bg-white shadow-xl transition-transform duration-300 flex flex-col ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b">
          <h2 className="text-xl font-bold">Your Order ({totalItems})</h2>
          <RxCross2
            onClick={onClose}
            className="text-2xl cursor-pointer text-gray-600 hover:text-red-600"
          />
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {orderPlaced ? (
            <div className="text-center mt-16">
              <p className="text-2xl font-bold text-green-600">Order placed!</p>
              <p className="text-gray-500 mt-2 text-sm">
                Your burgers are on the way. Thanks for ordering with BurgerBite.
              </p>
            </div>
          ) : items.length === 0 ? (
            <p className="text-gray-500 text-center mt-16">
              Your cart is empty. Add a burger from the menu to get started.
            </p>
          ) : (
            <ul className="space-y-5">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 border-b pb-4">
                  <Image
                    src={item.image}
                    width={64}
                    height={64}
                    alt={item.name}
                    className="rounded-md object-cover w-16 h-16"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{item.name}</p>
                    <p className="text-red-600 font-semibold text-sm mt-1">
                      ${item.price.toFixed(2)}
                    </p>
                    <div className="flex items-center mt-2 gap-3">
                      <button
                        onClick={() => updateQty(item.id, item.qty - 1)}
                        className="border rounded-md p-1 hover:bg-gray-100"
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        <FiMinus size={12} />
                      </button>
                      <span className="text-sm">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.id, item.qty + 1)}
                        className="border rounded-md p-1 hover:bg-gray-100"
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        <FiPlus size={12} />
                      </button>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="ml-auto text-gray-400 hover:text-red-600"
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && !orderPlaced && (
          <div className="border-t px-6 py-5">
            <div className="flex justify-between font-semibold mb-4">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-orange-600 hover:bg-blue-950 text-white py-3 rounded-md font-semibold transition-colors"
            >
              Checkout
            </button>
            <button
              onClick={clearCart}
              className="w-full mt-2 text-sm text-gray-500 hover:text-red-600"
            >
              Clear cart
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;
