"use client";
import Image from "next/image";
import { FaStar } from "react-icons/fa";
import { BiShoppingBag } from "react-icons/bi";
import burgers from "../data/burgers";
import { useCart } from "../context/CartContext";

function Menugrid() {
  const { addToCart } = useCart();

  return (
    <div id="menu" className="mt-24 px-6 md:px-16 lg:px-24 scroll-mt-20">
      <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center leading-[3rem]">
        OUR FULL <span className="text-red-600 ml-2">MENU</span>
      </h1>
      <p className="text-center text-gray-500 text-[0.85rem] mt-2 max-w-xl mx-auto">
        Every burger is made fresh to order with locally sourced beef,
        chicken, and a house-baked bun.
      </p>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {burgers.map((burger) => (
          <div
            key={burger.id}
            className="p-5 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col h-full"
          >
            <div className="h-[120px] flex items-center justify-center">
              <Image
                src={burger.image}
                width={200}
                height={100}
                alt={burger.name}
                className="max-h-full w-auto mx-auto object-contain"
              />
            </div>
            <p className="font-semibold mt-3">{burger.name}</p>
            <div className="mt-2 flex">
              <aside className="flex">
                {Array.from({ length: burger.rating }).map((_, i) => (
                  <FaStar key={i} className="text-[1rem] text-yellow-600" />
                ))}
              </aside>
              <p className="ml-2 text-gray-500 text-[0.8rem]">
                ({burger.reviews})
              </p>
            </div>
            <p className="mt-2 text-[0.8rem] text-gray-500 flex-1">
              {burger.description}
            </p>
            <div className="mt-5 flex justify-between items-center">
              <p className="text-[1.1rem] font-semibold text-red-600">
                ${burger.price.toFixed(2)}
              </p>
              <button
                onClick={() => addToCart(burger)}
                className="bg-orange-600 text-white hover:bg-green-600 px-4 py-2 rounded-md flex items-center gap-2 text-sm"
                aria-label={`Add ${burger.name} to cart`}
              >
                <BiShoppingBag /> Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menugrid;
