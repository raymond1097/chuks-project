import { useState, useEffect } from "react";
import { SearchIcon } from "lucide-react";
import Footer from "./Footer";
import PopularCategories from "./Home/PopularCategories";
import ChefCategories from "./Home/ChefCategories";

const HomePage = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* HERO SECTION */}
      <section id="hero" className="relative min-h-screen bg-[url('/home.png')] bg-cover bg-center bg-no-repeat flex items-center pt-20 md:pt-24">
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 px-4 md:px-8">
          <h1 className="text-3xl md:text-5xl font-semibold leading-tight mt-14 text-white mb-8 w-full md:max-w-2xl">
            The Heart of Nigerian Home Cooking
          </h1>
          <p className="text-sm md:text-4xl text-gray-200 mb-8 max-w-6xl">
            Handcrafted with passion, delivered with care.
          </p>
          <a href="#" className="inline-block px-6 py-3 bg-[#FF7A18] text-white font-semibold rounded-md hover:bg-[#FF7A20] transition">
            Discover what's new
          </a>
        </div>

        <div className="absolute inset-x-0 -bottom-8 flex justify-center px-6">
          <div className="relative max-w-2xl w-full">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-600" />
            <input type="text" aria-label="Search for food" placeholder="What are you craving for today?" className="w-full pl-12 pr-6 py-4 md:py-5 rounded-lg shadow-xl outline-none font-medium text-neutral-900 bg-white"/>
          </div>
        </div>
      </section>

      {/* POPULAR CATEGORIES */}
      <PopularCategories />

      {/* CHEF'S SPECIAL */}
      <ChefCategories />

      {/* CTA SECTION */}
      <section className="relative min-h-screen bg-[url('/cta.png')] bg-cover bg-center bg-no-repeat flex items-center">
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="relative z-10 px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-8 max-w-2xl">
            Introducing Our New Menu Additions!
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-xl">
            Explore exciting new dishes, crafted with the freshest ingredients and authentic Nigerian flavors. Limited time offer!
          </p>
          <a href="#" className="inline-block px-6 py-3 bg-[#FF7A18] text-white font-semibold rounded-md hover:bg-[#FF7A20] transition"
          >
            Discover what's new
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </>
  );
};

export default HomePage;