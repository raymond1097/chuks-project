import { useState } from "react";

const DeliveryDetails = () => {
  const [formData, setFormData] = useState({
    deliveryTime: "",
    instructions: "",
    contactPhone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddressChange = () => {
    alert("Redirecting to address selection...");
  };

  return (
    <section className="min-h-screen mt-8 md:mt-14 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-lg shadow-sm p-6 md:p-8 space-y-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Delivery Details
        </h2>

        <div className="space-y-6 border-t pt-4 border-gray-300">

          <div className="relative">
            <input type="text" name="address" placeholder="Enter delivery address" className="w-full border border-gray-200 rounded-md py-4 px-2 text-neutral-900 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all"/>
            <button onClick={handleAddressChange} className="absolute top-4 right-4 text-blue-500 text-xs font-medium hover:underline">
              Change Address
            </button>
          </div>

          <div>
            <label className="block text-gray-800 font-semibold mb-2">
              Delivery Time
            </label>
            <input type="text" name="deliveryTime" value={formData.deliveryTime} placeholder="ASAP (30-25 mins)" onChange={handleChange} className="w-full border border-gray-200 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-100 placeholder:text-gray-300 text-neutral-900 focus:border-blue-400 transition-all"/>
          </div>

          <div>
            <label className="block text-gray-800 font-semibold mb-2">
              Delivery Instructions{" "}
              <span className="text-gray-400 font-normal">(Optional)</span>
            </label>
            <textarea name="instructions" rows="3" placeholder="E.g. leave at the front door, knock twice..." value={formData.instructions} onChange={handleChange} className="w-full border border-gray-200 rounded-md p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all resize-none" />
          </div>

          <div>
            <label className="block text-gray-800 font-semibold mb-2">
              Contact Phone
            </label>
            <input type="text" name="contactPhone" value={formData.contactPhone} onChange={handleChange} placeholder="e.g. +2348012345678" className="w-full border border-gray-200 rounded-md p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all"/>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeliveryDetails;