
"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { Trash2, Plus, Minus } from "lucide-react";

export default function CartPage() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart();

  return (
    <main className="min-h-screen bg-[#f5e8dc] px-6 py-16 text-[#38231e]">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-10 font-serif text-4xl">Your Shopping Bag</h1>

        {cartItems.length === 0 ? (
          <div className="py-20 text-center">
            <h2 className="mb-4 text-2xl font-serif">
              Your bag is currently empty.
            </h2>
            <Link
              href="/"
              className="inline-block bg-[#38231e] px-7 py-3 text-white"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center gap-5 border-b border-[#38231e]/20 pb-6"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-28 w-24 object-cover"
                  />

                  <div className="flex-1">
                    <h3 className="font-serif text-lg">{item.name}</h3>
                    <p>₹{item.price.toLocaleString("en-IN")}</p>

                    <div className="mt-3 flex items-center gap-4">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                      >
                        <Minus size={16} />
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>

                  <button onClick={() => removeFromCart(item.id)}>
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-10 text-right">
              <h2 className="text-2xl font-serif">
                Total: ₹{cartTotal.toLocaleString("en-IN")}
              </h2>
              <button className="mt-5 bg-[#38231e] px-8 py-3 text-white">
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
