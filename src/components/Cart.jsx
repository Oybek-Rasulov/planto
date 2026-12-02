import { useState } from "react";
import { X, CheckCircle,  } from "lucide-react";

import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../features/cartSlice";

import { Plus, Minus, Trash2, ShoppingBag } from "lucide-react";

function Cart() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useDispatch();

  const items = useSelector((state) => state.cart.items);

  const totalPrice = items.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0,
  );

  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <section className="min-h-screen bg-[#101510] text-white px-10 py-20">
      <h1 className="text-5xl font-semibold text-center mb-16">Your Cart</h1>
      <Link
        to="/"
        className="inline-flex items-center justify-center ml-152 gap-3 px-6 py-3 mb-10 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300"
      >
        <ArrowLeft size={20} />
        Continue Shopping
      </Link>

      <div className="max-w-5xl mx-auto">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag size={70} className="mx-auto mb-5 opacity-40" />
            <h2 className="text-3xl font-semibold">Your cart is empty</h2>
            <p className="opacity-50 mt-3">Add some beautiful plants!</p>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-6">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-8 p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-32 h-32 object-contain"
                  />

                  <div className="flex-1">
                    <h2 className="text-2xl font-semibold">{item.title}</h2>

                    <p className="opacity-50 mt-2">{item.description}</p>

                    <p className="text-xl mt-4">${item.price}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => dispatch(decreaseQuantity(item.id))}
                      className="p-2 rounded-full border border-white/20 hover:bg-white/10"
                    >
                      <Minus size={18} />
                    </button>

                    <span className="text-xl">{item.quantity}</span>

                    <button
                      onClick={() => dispatch(increaseQuantity(item.id))}
                      className="p-2 rounded-full border border-white/20 hover:bg-white/10"
                    >
                      <Plus size={18} />
                    </button>
                  </div>

                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 size={24} />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-12 p-8 rounded-3xl border border-white/10 bg-white/5">
              <div className="flex justify-between text-xl mb-5">
                <span>Total products:</span>
                <span>{totalItems}</span>
              </div>

              <div className="flex justify-between text-3xl font-semibold">
                <span>Total:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>

              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full mt-8 py-5 rounded-full bg-white text-black font-semibold text-xl hover:bg-green-400 transition duration-300"
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>

{isModalOpen && (
  <div
    onClick={() => setIsModalOpen(false)}
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md px-5"
  >
    <div
      onClick={(e) => e.stopPropagation()}
      className="relative w-full max-w-lg p-10 rounded-4xl border border-white/20 bg-[#172019] text-white shadow-2xl"
    >
      <button
        onClick={() => setIsModalOpen(false)}
        className="absolute top-6 right-6 text-white/60 hover:text-white transition"
      >
        <X size={25} />
      </button>

      <div className="flex justify-center mb-6">
        <div className="p-5 rounded-full bg-green-400/10 text-green-400">
          <ShoppingBag size={40} />
        </div>
      </div>

      <h2 className="text-3xl font-semibold text-center mb-3">
        Confirm Order
      </h2>

      <p className="text-white/50 text-center mb-8">
        Review your order before confirming.
      </p>

      <div className="space-y-5 border-y border-white/10 py-6">
        <div className="flex justify-between">
          <span className="text-white/60">Total products</span>
          <span>{totalItems}</span>
        </div>

        <div className="flex justify-between text-2xl font-semibold">
          <span>Total price</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
      </div>

      <div className="flex gap-4 mt-8">
        <button
          onClick={() => setIsModalOpen(false)}
          className="flex-1 py-4 rounded-full border border-white/20 hover:bg-white/10 transition"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            alert("Order confirmed!");
            setIsModalOpen(false);
          }}
          className="flex-1 flex items-center justify-center gap-2 py-4 rounded-full bg-green-400 text-black font-semibold hover:bg-green-300 transition"
        >
          <CheckCircle size={20} />
          Confirm
        </button>
      </div>
    </div>
  </div>
)}

    </section>
  );
}

export default Cart;
