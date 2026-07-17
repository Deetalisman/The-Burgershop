"use client";
import { FaHamburger } from "react-icons/fa";
import { BiCycling } from "react-icons/bi";
import { BiShoppingBag } from "react-icons/bi";
import { HiMiniBars3BottomRight } from "react-icons/hi2";
import { useCart } from "../context/CartContext";

const navLinks = [
  { label: "Home", href: "#top" },
  { label: "Menu", href: "#menu" },
  { label: "Reserve", href: "#reserve" },
  { label: "Contact", href: "#footer" },
];

function Menubar({ setmobilenav, setCartOpen }) {
  const { totalItems } = useCart();

  function handlemobilenav() {
    setmobilenav(true);
  }

  return (
    <div id="top" className=" flex lg:px-16 px-2 md:px-7 py-4 justify-between">
      {/* Logo */}
      <div className="flex mt-2">
        <FaHamburger className=" text-[1.55rem] lg:text-3xl text-orange-500" />
        <h1 className="ml-2 text-[1.1rem] md:text-[1.3rem] lg:text-2xl font-semibold">
          BurgerBite
        </h1>
      </div>
      {/* Links */}
      <ul className="hidden md:flex text-[0.9rem] lg:text-base lg:space-x-9 space-x-4 font-semibold mt-3 lg:mt-2">
        {navLinks.map((link) => (
          <li key={link.label}>
            <a href={link.href} className="hover:text-red-600">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      {/* order and cart */}
      <div className="flex">
        <a
          href="#menu"
          className="bg-blue-950 flex hover:bg-orange-600 text-white lg:x-7 px-3 py-2 lg:py-3 rounded-md"
        >
          <BiCycling className="text-white text-[1.4rem]" />
          <p className="text-[0.7rem] ml-2 mt-1">Order Now</p>
        </a>
        <button
          onClick={() => setCartOpen(true)}
          className="relative bg-orange-600 ml-1 md:ml-3 text-white px-4 py-2 rounded-md"
          aria-label="Open cart"
        >
          <BiShoppingBag className="text-white text-[1.4rem]" />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[0.65rem] w-5 h-5 flex items-center justify-center rounded-full">
              {totalItems}
            </span>
          )}
        </button>
        <HiMiniBars3BottomRight
          onClick={handlemobilenav}
          className="md:hidden cursor-pointer block text-3xl ml-2 md:ml-4"
        />
      </div>
    </div>
  );
}

export default Menubar;
