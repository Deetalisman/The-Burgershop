"use client";
import Image from "next/image";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { BiShoppingBag } from "react-icons/bi";
import { FaStar } from "react-icons/fa";
import burgers from "../data/burgers";
import { useCart } from "../context/CartContext";

const popularBurgers = burgers.slice(0, 6);

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1324 },
    items: 4,
    slidesToSlide: 1, // optional, default to 1.
  },
  tablet: {
    breakpoint: { max: 1324, min: 764 },
    items: 2,
    slidesToSlide: 1, // optional, default to 1.
  },
  mobile: {
    breakpoint: { max: 764, min: 0 },
    items: 1,
    slidesToSlide: 1, // optional, default to 1.
  },
};
function Ourburger() {
  const { addToCart } = useCart();
  return (
    <div className="mt-20  mb-8">
      <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center leading-[3rem]">
        OUR POPULAR
        <span className="text-red-600 ml-3">BURGER</span>
      </h1>
      <div className="mt-10  px-16 md:px-28">
        <Carousel
          additionalTransform={0}
          arrows={true}
          autoPlay={true}
          autoPlaySpeed={4000}
          centerMode={false}
          inifinite
          responsive={responsive}
          itemClass="item"
          showDots={false}
        >
          {popularBurgers.map((burger) => (
            <div
              key={burger.id}
              className="p-6 bg-white w-[100%] md:w-[90%] rounded-lg"
            >
              <Image
                src={burger.image}
                className="mx-auto"
                width={200}
                height={100}
                alt={burger.name}
              />
              <p className="font-semibold mt-3">{burger.name}</p>
              <div className="mt-2 flex">
                <aside className="flex">
                  {Array.from({ length: burger.rating }).map((_, i) => (
                    <FaStar key={i} className="text-[1.1rem] text-yellow-600" />
                  ))}
                </aside>
                <p className="ml-2 text-gray-500 text-[0.8rem]">
                  ({burger.reviews})
                </p>
              </div>
              <p className="mt-2 text-[0.8rem] text-gray-500">
                {burger.description}
              </p>
              <div className="mt-5 flex justify-between">
                <p className="text-[1.1rem] font-semibold mt-1 text-red-600">
                  ${burger.price.toFixed(2)}
                </p>
                <button
                  onClick={() => addToCart(burger)}
                  className="bg-orange-600 ml-3 text-white hover:bg-green-600 px-4 py-2 rounded-md"
                  aria-label={`Add ${burger.name} to cart`}
                >
                  <BiShoppingBag className="text-white text-[1.3rem]" />
                </button>
              </div>
            </div>
          ))}
        </Carousel>
      </div>
    </div>
  );
}

export default Ourburger;
