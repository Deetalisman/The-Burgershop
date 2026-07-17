"use client";
import { useState } from "react";
import Homepage from "../homepage/page";
import Menubar from "../menubar/page";
import Mobilemenu from "../mobilemenu/page";
import CartDrawer from "../cart/CartDrawer";

function Allhome() {
  const [mobilenav, setmobilenav] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  return (
    <div className="relative">
      <Menubar setmobilenav={setmobilenav} setCartOpen={setCartOpen} />
      <Homepage />
      {mobilenav && (
        <Mobilemenu setmobilenav={setmobilenav} mobilenav={mobilenav} />
      )}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}

export default Allhome;
