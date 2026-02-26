import { populars } from "../../datas/data"
import { useState, useEffect } from "react";
import { PlusIcon } from "lucide-react";
import { useCart } from "../CartContext";

const PopularSection = ({ onSelect }) => {
  const [showAllFoods, setShowAllFoods] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { addToCart } = useCart()

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const visibleCategories = isMobile && !showAllFoods ? populars.slice(0, 3) : populars;
  return (
    <section className="min-h-screen flex flex-col py-8 md:py-12 bg-[#F3F4F6] px-4 md:px-8">
      <h2 className="text-neutral-900 font-bold text-2xl md:text-3xl mb-4 md:mb-8">
        Popular
      </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10 w-full auto-rows-fr">
      {visibleCategories.map((popular) => (
        <div key={popular.id} onClick={() => onSelect(popular)} className="flex md:flex-col h-full p-2 md:p-0 bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden cursor-pointer">

          <div className="w-28 md:w-full shrink-0">
            <img src={popular.image} alt={popular.name} className="w-full h-28 sm:h-32 md:h-48 object-cover rounded-sm md:rounded-t-xl"/>
          </div>

          <div className="flex flex-col flex-1 text-left px-4 md:pt-4 md:pb-6">
            <div>
              <h3 className="text-gray-900 font-semibold text-base md:text-xl mb-2">
                {popular.name}
              </h3>
              <p className="text-neutral-700 text-sm font-medium leading-snug line-clamp-2">
                {popular.description}
              </p>
            </div>

            <div className="flex items-center justify-between mt-auto md:pt-8 md:pb-6">
              <p className="text-[#FF7A18] font-semibold text-sm md:text-lg">
                ₦{popular.price.toLocaleString()}
              </p>
              <button onClick={(e) => { e.stopPropagation(); addToCart(popular, {});}}
                className="w-6 h-6 flex items-center justify-center bg-[#FF7A18] rounded-full hover:bg-[#FF7A40] text-white transition cursor-pointer">
                <PlusIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>

    {populars?.length > 3 && (
      <button onClick={() => setShowAllFoods(!showAllFoods)} className="mt-8 md:hidden text-[#1E88E5] font-medium cursor-pointer">
        {showAllFoods ? "Show Less" : "View All Categories"}
      </button>
    )}
  </section>
  )
}

export default PopularSection