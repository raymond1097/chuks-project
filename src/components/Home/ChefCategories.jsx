import { useState, useEffect } from "react";
import { chefSpecials } from "../../datas/data";
import { useCart } from "../CartContext";

const ChefCategories = () => {
  const [showAllChef, setShowAllChef] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const visibleChefSpecials = isMobile && !showAllChef ? chefSpecials.slice(0, 3) : chefSpecials;

  return (
    <section id="chef" className="min-h-screen flex flex-col items-center py-24 bg-[#F3F4F6] px-8">
      <h2 className="text-neutral-900 font-bold text-2xl md:text-4xl mb-10">
        Chef's Special
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 w-full">
        {visibleChefSpecials.map((chefSpecial) => (
          <div key={chefSpecial.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
            <img src={chefSpecial.image} alt={chefSpecial.name} className="w-full h-44 object-cover rounded-t-lg"/>

            <div className="flex flex-col px-4 py-4">
              <h3 className="text-gray-900 font-semibold text-xl mb-2">
                {chefSpecial.name}
              </h3>
              <p className="text-neutral-800 text-sm font-medium">
                {chefSpecial.description}
              </p>

              <div className="flex justify-between items-center mt-8 mb-8">
                <p className="text-[#FF7A18] font-medium">
                  ₦{chefSpecial.price.toLocaleString()}
                </p>
                <button onClick={() => addToCart(chefSpecial)} className="px-8 py-4 bg-[#FF7A18] rounded-lg hover:bg-[#FF7A40] text-white font-medium transition cursor-pointer">
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {chefSpecials.length > 3 && (
        <button onClick={() => setShowAllChef(!showAllChef)} className="mt-8 md:hidden text-[#1E88E5] font-medium cursor-pointer">
          {showAllChef ? "Show Less" : "View All Categories"}
        </button>
      )}
    </section>
  );
};

export default ChefCategories;