
import { ShoppingBag, Check } from "lucide-react";
import { useDispatch } from "react-redux";
import { useState } from "react";

import data from "../data/data.json";
import { addToCart } from "../features/cartSlice";

function Selling() {
  const dispatch = useDispatch();
  const [addedItems, setAddedItems] = useState([]);

  const handleAddToCart = (plant) => {
    dispatch(addToCart(plant));

    setAddedItems((prev) => [...prev, plant.id]);

    setTimeout(() => {
      setAddedItems((prev) => prev.filter((id) => id !== plant.id));
    }, 1000);
  };

  return (
    <section className="pt-20 flex items-center justify-center flex-wrap flex-col">

      {/* Heading */}
      <h1 className="relative text-center text-white font-semibold text-[55px] py-10 px-12 leading-none tracking-normal mb-20

        before:content-[''] before:absolute before:top-0 before:right-0
        before:w-20 before:h-20 before:border-t-2 before:border-r-2 before:border-white

        after:content-[''] after:absolute after:bottom-0 after:left-0
        after:w-20 after:h-20 after:border-b-2 after:border-l-2 after:border-white">

        Our Top Selling

      </h1>

      {/* Products */}
      <div className="flex items-center justify-center flex-wrap gap-20">

        {data.map((plant) => {
          const isAdded = addedItems.includes(plant.id);

          return (
            <div
              key={plant.id}
              className="relative w-lg h-161 mx-15 flex items-start justify-center mt-15 rounded-[3.5rem] border border-white/20 bg-white/5 backdrop-blur-xl shadow-[inset_0_0_2rem_rgba(255,255,255,0.03)] flex-col p-12.5 text-white"
            >

              <img
                className="absolute -top-30 left-1/1000"
                src={plant.image}
                alt={plant.title}
              />

              <p className="pt-40 font-normal text-[38px] leading-none opacity-75 pb-5">
                {plant.title}
              </p>

              <p className="font-normal text-2xl leading-none opacity-75 pb-10">
                {plant.description}
              </p>

              <div className="flex items-center justify-between w-full">

                <p className="font-normal text-[38px] leading-none opacity-75">
                  {plant.price}$
                </p>

                {/* Add to Cart Button */}
                <button
                  onClick={() => handleAddToCart(plant)}
                  className={`w-16 h-16 flex items-center justify-center rounded-2xl border transition-all duration-300 cursor-pointer

                    ${
                      isAdded
                        ? "border-green-400 bg-green-400/20 text-green-400 scale-110"
                        : "border-white/30 text-white hover:border-green-400 hover:bg-green-400/10 hover:text-green-400 hover:scale-110"
                    }`}
                >
                  {isAdded ? (
                    <Check size={32} />
                  ) : (
                    <ShoppingBag size={32} />
                  )}
                </button>

              </div>
            </div>
          );
        })}

      </div>
    </section>
  );
}

export default Selling;
