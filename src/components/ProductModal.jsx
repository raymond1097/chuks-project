import { useState, useEffect } from "react";
import { X, Flame, Leaf, Info } from "lucide-react";
import { proteinOptions, sideOptions } from "../datas/data"

const ProductModal = ({ product, isOpen, onClose }) => {
  const BASE_PRICE = product?.price || 0;

  const [selectedProtein, setSelectedProtein] = useState("Fried Chicken");
  const [selectedSides, setSelectedSides] = useState([]);

  useEffect(() => {
    if (product && product.proteins && product.proteins.length > 0) {
      setSelectedProtein(product.proteins[0].name);
    } else {
      setSelectedProtein("Fried Chicken");
    }

    setSelectedSides([]);
  }, [product]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  const toggleSide = (sideId) => {
    if (selectedSides.includes(sideId)) {
      setSelectedSides(selectedSides.filter((id) => id !== sideId));
    } else {
      setSelectedSides([...selectedSides, sideId]);
    }
  };

  // Calculate total price
  const calculateTotal = () => {
    // Find selected protein price
    const protein = proteinOptions.find(
      (item) => item.name === selectedProtein
    );

    const proteinPrice = protein ? protein.extraPrice : 0;

    // Add all selected side prices
    let sidesPrice = 0;
    selectedSides.forEach((sideId) => {
      const side = sideOptions.find((item) => item.id === sideId);
      if (side) {
        sidesPrice += side.extraPrice;
      }
    });

    return BASE_PRICE + proteinPrice + sidesPrice;
  };

  if (!isOpen || !product) {
    return null;
  }
  return (
    <section className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-0 md:p-4 overflow-hidden">
      <div className="flex flex-col md:flex-row w-full h-full md:h-auto md:max-w-6xl mx-auto bg-[#F3F4F6] overflow-hidden shadow-2xl">
        
        <div className="w-full md:w-1/2 h-[35vh] md:h-auto relative shrink-0">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        </div>

        <div className="w-full md:w-1/2 p-6 md:m-4 rounded-none md:rounded-lg bg-white relative overflow-y-auto max-h-none md:max-h-[90vh]">
          <button onClick={onClose} className="absolute right-4 top-5 px-2 py-1 bg-black text-white cursor-pointer z-10">
            <X size={18} />
          </button>

          <header className="mb-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-1">
              {product.name}
            </h1>
            <p className="text-xl font-semibold text-[#FF7A18]">
              ₦{calculateTotal().toLocaleString()}
            </p>
            <p className="text-sm text-gray-500 mt-4 leading-relaxed">
              {product.description}
            </p>
          </header>

          <div className="flex flex-wrap gap-4 mb-4 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Flame size={14} className="text-[#FF7A18]" /> Mildly spicy
            </span>
            <span className="flex items-center gap-1">
              <Leaf size={14} className="text-[#FF7A18]" /> Vegetarian option available
            </span>
            <button className="text-blue-500 flex items-center gap-1 hover:underline">
              <Info size={14} /> View Allergies
            </button>
          </div>

          <section className="mb-4">
            <h3 className="font-bold text-gray-800 mb-4">Choose Your Protein</h3>
            <div className="space-y-3">
              {proteinOptions.map((protein) => (
                <label key={protein.name} className="flex items-center justify-between p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <input type="radio" name="protein" className="w-5 h-5 accent-[#FF7A18]" checked={selectedProtein === protein.name} onChange={() => setSelectedProtein(protein.name)}/>
                    <span className="text-sm font-medium text-gray-900">
                      {protein.name}
                    </span>
                  </div>
                  <span className="text-sm text-gray-900">
                    {protein.label || `+₦${protein.extraPrice}`}
                  </span>
                </label>
              ))}
            </div>
          </section>

          <section className="mb-4">
            <h3 className="font-bold text-gray-800 mb-4">
              Extra Sides (Optional)
            </h3>
            <div className="space-y-3">
              {sideOptions.map((side) => (
                <label key={side.id} className="flex items-center justify-between p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <input  type="checkbox" className="w-5 h-5 rounded accent-[#FF7A18]" checked={!!selectedSides[side.id]} onChange={() => toggleSide(side.id)}/>
                    <span className="text-sm font-medium text-gray-900">
                      {side.name}
                    </span>
                  </div>
                  <span className="text-sm text-gray-900">+₦{side.extraPrice}</span>
                </label>
              ))}
            </div>
          </section>

          <section className="pb-4">
            <h3 className="font-bold text-gray-800 mb-2">
              Special Instructions
            </h3>
            <textarea placeholder="E.g no onion, food is too spicy, food is too hot hhhhhhhhhh food is tasty" className="w-full p-4 border rounded-lg text-sm border-gray-300 focus:outline-none focus:ring-1 focus:ring-[#FF7A18] h-24 resize-none placeholder:text-gray-400"
            />
          </section>
        </div>
      </div>
    </section>
  );
};

export default ProductModal;