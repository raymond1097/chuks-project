import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MinusIcon, PlusIcon, X } from "lucide-react";

import Footer from "./Footer";
import OrderSummary from "./OrderSummary";
import DeliveryDetails from "./DeliveryDetails";
import { useCart } from "./CartContext";

const MyOrders = () => {
  const navigate = useNavigate();
  const { items, increaseQty, decreaseQty, removeItem } = useCart();
  const [showDeliveryDetails, setShowDeliveryDetails] = useState(false);

  // Calculate subtotal
  let subtotal = 0;
  items.forEach((item) => {
    const price = Number(item.price) || 0;
    const quantity = item.quantity;

    subtotal += price * quantity;
  });

  // Delivery fee (only if cart has items)
  let deliveryFee = 0;
  if (subtotal > 0) {
    deliveryFee = 1500;
  }

  // Tax (7.5%)
  const taxRate = 0.075;
  const tax = subtotal * taxRate;

  // Final total
  const total = subtotal + deliveryFee + tax;

  // Total number of items
  let totalItems = 0;
  items.forEach((item) => {
    totalItems += item.quantity;
  });

  // Button Handlers
  const goToExplorePage = () => {
    navigate("/explore");
  };

  const handleCheckout = () => {
    if (items.length === 0) {
      alert("Your cart is empty");
      return;
    }

    setShowDeliveryDetails(true);
  };
  return (
    <>
      <section className="min-h-screen flex flex-col py-10 md:py-16 bg-[#F3F4F6] px-4 md:px-8">
        <div className="w-full max-w-4xl mx-auto p-4 mt-14  bg-white rounded-lg">
          <h2 className="hidden md:block text-xl md:text-2xl items-center font-semibold mb-6 text-neutral-900">
            Your Cart
          </h2>

          <div className="flex flex-col space-y-4">
            {items.length === 0 ? (
              <p className="text-center text-gray-500">Your cart is empty</p>
            ) : (
              items.map((item) => (
                <div key={item.uniqueId} className="bg-white p-2 rounded-xl items-center border border-gray-200 shadow-sm flex gap-4 md:gap-6">

                  <div className="flex shrink-0">
                    <img src={item.image} alt={item.name} className="w-32 h-32 md:w-32 md:h-32 rounded-lg object-cover"/>
                  </div>

                  <div className="flex flex-col md:flex-row md:items-center flex-1 justify-between">
                    <div>
                      <h4 className="font-bold text-lg md:text-xl text-[#111827] leading-tight mb-2">
                        {item.name}
                      </h4>
                      <p className="text-gray-500 text-sm md:text-base">
                       With plantain, extra pepper sauce
                      </p>
                    </div>

                    <div className="flex flex-col md:flex-row items-center md:gap-8 w-full md:w-auto mt-2 md:mt-0">
                     <div className="flex w-full gap-8 items-center mb-4 md:mb-0 justify-between">
                        <button onClick={() => increaseQty(item.uniqueId)} className="p-1 text-neutral-900 bg-gray-200 rounded-md cursor-pointer">
                          <PlusIcon size={16} strokeWidth={3} />
                        </button>

                        <span className="text-2xl font-bold text-black">
                          {item.quantity}
                        </span>

                        <button onClick={() => decreaseQty(item.uniqueId)} className="p-1 text-neutral-900 bg-gray-200 rounded-md cursor-pointer">
                          <MinusIcon size={16} strokeWidth={3} />
                        </button>
                     </div>

                      <div className="flex w-full gap-8 items-center justify-between">
                        <span className="text-[#FF7A18] font-bold text-xl ml-4">
                        ₦{(item.price * item.quantity).toLocaleString()}
                        </span>

                        <button onClick={() => removeItem(item.uniqueId)} className="text-white px-2 py-1 bg-[#1F2937] md:bg-[#FF7A18] rounded-sm ml-2 cursor-pointer">
                          <X size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <button onClick={goToExplorePage} className="text-sm text-blue-500 hover:underline cursor-pointer mt-4">
            + Add more items from Chuks Kitchen
          </button>
        </div>

        <OrderSummary
          subtotal={subtotal}
          deliveryFee={deliveryFee}
          tax={tax}
          total={total}
          totalItems={totalItems}
          onCheckout={handleCheckout}
        />

        {showDeliveryDetails && (
          <div className="w-full animate-in fade-in slide-in-from-bottom-10 duration-1000">
            <DeliveryDetails />
          </div>
        )}
      </section>

      <Footer />
    </>
  );
};

export default MyOrders;