"use client";
import { useState } from "react";

function Joinus() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null); // null | "success" | "error"

  function handleSubmit(e) {
    e.preventDefault();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!validEmail) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  }

  return (
    <div className="text-center mt-20 px-10 md:px-28">
      <h1 className="text-2xl md:text-3xl font-bold leading-[3rem]">
        JOIN FOR HOT
        <span className="text-red-600 ml-2">OFFERS</span>
      </h1>
      <p className="text-[0.8rem] mt-2 text-gray-500">
        Sign up with your email and get exclusive discounts, new menu drops,
        and free delivery offers sent straight to your inbox.
      </p>
      <form onSubmit={handleSubmit} className="mt-5">
        <aside>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="text-[0.7rem] outline-none w-[15em] md:w-[25rem] text-black bg-slate-500 p-3 rounded-md placeholder:text-gray-200"
            type="email"
            placeholder="Enter your email"
          />
          <button
            type="submit"
            className="bg-green-600 hover:bg-orange-600  rounded-md text-[0.7rem] px-6 py-3 ml-1 text-white"
          >
            Subscribe
          </button>
        </aside>
        {status === "success" && (
          <p className="text-green-600 text-[0.8rem] mt-3">
            You&apos;re subscribed! Watch your inbox for hot offers.
          </p>
        )}
        {status === "error" && (
          <p className="text-red-600 text-[0.8rem] mt-3">
            Please enter a valid email address.
          </p>
        )}
      </form>
    </div>
  );
}

export default Joinus;
