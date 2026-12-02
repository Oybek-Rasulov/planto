
import { ListFilter, PlantPot, Search, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const items = useSelector((state) => state.cart.items);

  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <header>
      <section className="mx-auto flex items-center justify-between pt-10 max-w-[1620px] w-full px-15">

        {/* Logo */}
        <div className="flex items-center justify-center gap-5">
          <PlantPot color="#00ff4f" size={40} />

          <p className="text-white font-black text-[28px] leading-none opacity-75">
            Planto.
          </p>
        </div>

        {/* Navigation */}
        <ul className="flex items-center justify-center gap-15">
          <li>
            <Link to="/" className="text-white font-medium text-2xl opacity-75">
              Home
            </Link>
          </li>

          <li>
            <a href="#" className="text-white font-medium text-2xl opacity-75">
              Plants Type
            </a>
          </li>

          <li>
            <a href="#" className="text-white font-medium text-2xl opacity-75">
              More
            </a>
          </li>

          <li>
            <a href="#" className="text-white font-medium text-2xl opacity-75">
              Contact
            </a>
          </li>
        </ul>

        {/* Icons */}
        <div className="flex items-center justify-center gap-10">

          <Search color="white" opacity={0.75} />

          {/* Shopping Cart */}
          <Link to="/cart" className="relative cursor-pointer text-white">

            <ShoppingBag size={30} />

            <span className="absolute -top-3 -right-3 bg-green-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {totalItems}
            </span>

          </Link>

          <ListFilter color="white" opacity={0.75} />

        </div>
      </section>
    </header>
  );
}

export default Navbar;
