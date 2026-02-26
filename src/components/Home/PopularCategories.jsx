import { foods } from "../../datas/data"
import { useState, useEffect } from "react";

const PopularCategories = () => {
  const [showAllFoods, setShowAllFoods] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const visibleFoods = isMobile && !showAllFoods ? foods.slice(0, 3) : foods;
  return (
    <section className="min-h-screen flex flex-col items-center py-24 bg-[#F3F4F6] px-8">
      <h2 className="text-neutral-900 font-bold text-2xl md:text-4xl mb-10">
        Popular Categories
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 w-full">
        {visibleFoods.map((food) => (
          <div key={food.id} className="bg-white rounded-xl shadow hover:shadow-lg">
            <img src={food.image} alt={food.name} className="w-full h-48 object-cover rounded-t-lg"/>
            <div className="flex flex-col items-center text-center px-4 h-16 md:h-32">
              <h3 className="text-gray-900 font-semibold text-lg mt-4 md:mt-8">
                {food.name}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {foods.length > 3 && (
        <button
          onClick={() => setShowAllFoods(!showAllFoods)}
          className="mt-8 md:hidden text-[#1E88E5] font-medium cursor-pointer"
        >
          {showAllFoods ? "Show Less" : "View All Categories"}
        </button>
      )}
    </section>
  )
}

export default PopularCategories