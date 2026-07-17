import { FaHamburger } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";

function Foot() {
  return (
    <div
      id="footer"
      className="py-10 mt-10 px-10 md:px-24 xl:px-32 bg-gray-900 text-white scroll-mt-10"
    >
      <aside className="flex flex-wrap justify-between pb-7 border-b-2 border-gray-500">
        <div className="w-[100%] md:w-[46%] lg:w-[20rem]">
          <div className="flex mt-2">
            <FaHamburger className="text-2xl text-orange-500" />
            <h1 className="ml-2 text-xl font-semibold">BurgerBite</h1>
          </div>
          <p className="mt-5 text-[0.8rem] text-gray-500">
            Handcrafted burgers, made fresh daily and delivered hot to your
            door.
          </p>
          <p className="text-[0.8rem] mt-7 text-gray-300">
            hello@burgerbite.co.uk
          </p>
          <p className="text-red-300 mt-2">+44 20 7946 0958</p>
        </div>
        <div className="w-[100%] md:w-[46%] lg:w-[20rem] md:mt-0  mt-8">
          <p className="font-semibold">Products</p>
          <article className="flex flex-col space-y-4 text-[0.8rem] mt-8">
            <a className="text-gray-500 hover:text-white" href="#menu">
              Chicken Burger
            </a>
            <a href="#menu" className="text-gray-500 hover:text-white">
              Beef Burger
            </a>
            <a href="#menu" className="text-gray-500 hover:text-white">
              Crispy Burger
            </a>
            <a href="#menu" className="text-gray-500 hover:text-white">
              Classic Burger
            </a>
            <a href="#menu" className="text-gray-500 hover:text-white">
              Delight Burger
            </a>
          </article>
        </div>
        <div className="w-[100%] md:w-[46%] lg:w-[20rem] lg:mt-0 mt-8">
          <p className="font-semibold">Quick Links</p>
          <article className="flex flex-col space-y-4 text-[0.8rem] mt-8">
            <a className="text-gray-500 hover:text-white" href="#top">
              Home
            </a>
            <a href="#menu" className="text-gray-500 hover:text-white">
              Menu
            </a>
            <a href="#reserve" className="text-gray-500 hover:text-white">
              Reserve a Table
            </a>
            <a href="#footer" className="text-gray-500 hover:text-white">
              Contact
            </a>
          </article>
        </div>
        <div className="w-[100%] md:w-[46%] lg:w-[20rem] lg:mt-0 mt-8">
          <p className="font-semibold">OPENING HOURS</p>
          <p className="text-[0.8rem] mt-8">
            Monday-Saturday:<span className="text-yellow-300"> 11am - 10pm</span>
          </p>
          <p className="text-[0.8rem] mt-2">
            Sunday:<span className="text-yellow-300"> 12pm - 8pm</span>
          </p>
          <div className="text-[1.5rem] flex space-x-6 mt-10 cursor-pointer">
            <FaFacebook className="text-blue-400" />
            <FaInstagram className="text-red-300" />
            <FaTwitter className="text-blue-400" />
          </div>
        </div>
      </aside>
      <p className="text-center text-gray-500 text-[0.8rem] mt-4">
        Copyright 2026. All rights reserved.
      </p>
    </div>
  );
}

export default Foot;
