import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

import Footer from "./Footer";
import PopularSection from "./Explore/PopularSection";
import EntreesSection from "./Explore/EntreesSection";
import SwallowSection from "./Explore/SwallowSection";
import ProductModal from "./ProductModal";

const ExplorePage = () => {
  const location = useLocation();

  // --- Refs for menu sections ---
  const menuSections = [
    { title: "Popular", ref: useRef(null) },
    { title: "Jollof Rice & Entrees", ref: useRef(null) },
    { title: "Swallow & Soups", ref: useRef(null) },
    { title: "Grills & Sides", ref: useRef(null) },
    { title: "Beverages", ref: useRef(null) },
    { title: "Desserts", ref: useRef(null) },
  ];

  const dropdownRef = useRef(null);

  const [isDropdownOpen, setIsDropdownOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const scrollToSection = (sectionRef) => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    setIsDropdownOpen(false);
  };

  return (
    <>
      {/* HERO SECTION */}
      <section id="explore" className="relative min-h-screen bg-[url('/home.png')] md:bg-[url('/explorehero.png')] bg-cover bg-center bg-no-repeat flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 px-8 my-auto">
          <h1 className="text-3xl md:text-5xl font-semibold text-white mb-6 leading-tight w-full md:max-w-2xl">
            Chuks Kitchen
          </h1>
          <p className="text-[19px] font-medium md:text-2xl md:font-semibold text-gray-200 mb-8 max-w-6xl">
            Chuks Kitchen Nigerian Home Cooking • 4.8 (1.2k reviews)
          </p>
        </div>
      </section>

      {/* CATEGORY DROPDOWN */}
      <section className="w-full bg-[#F3F4F6] md:py-5 md:pt-16 md:px-8">
        <div className="bg-white rounded-t-lg" ref={dropdownRef}>
          <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="w-full text-left px-4 py-4 text-xl md:text-sm font-semibold text-neutral-900 cursor-pointer" aria-haspopup="menu" aria-expanded={isDropdownOpen}>
            Menu Categories
          </button>

          {isDropdownOpen && (
            <div className="w-full bg-white text-neutral-900" role="menu">
              {menuSections.map((section) => (
                <div key={section.title} onClick={() => scrollToSection(section.ref)} className="w-full text-left px-4 py-3 text-xl md:text-sm font-medium cursor-pointer transition border-l-3 border-transparent hover:border-[#FF7A18] hover:bg-[#FFE1C4]">
                  {section.title}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* MENU SECTIONS */}
      <section ref={menuSections[0].ref}>
        <PopularSection onSelect={setSelectedProduct} />
      </section>

      <section ref={menuSections[1].ref}>
        <EntreesSection onSelect={setSelectedProduct} />
      </section>

      <section ref={menuSections[2].ref}>
        <SwallowSection onSelect={setSelectedProduct} />
      </section>

      {/* PRODUCT MODAL */}
      <ProductModal product={selectedProduct} isOpen={!!selectedProduct} onClose={() => setSelectedProduct(null)}/>

      <Footer />
    </>
  );
};

export default ExplorePage;