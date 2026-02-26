import { useState } from "react";

const OrderSummary = ({ subtotal, deliveryFee, tax, onCheckout }) => {
  const [promoCode, setPromoCode] = useState("");
  const [instructions, setInstructions] = useState("");
  const [orderType, setOrderType] = useState("delivery");

  // Fees
  let serviceFee = 0;
  if (subtotal > 0) {
    serviceFee = 500;
  }

  let finalTotal = 0;
  if (orderType === "pickup") {
    finalTotal = subtotal + tax + serviceFee;
  } else {
    finalTotal = subtotal + deliveryFee + tax + serviceFee;
  }

  return (
    <section className="w-full max-w-xl mx-auto mt-8 md:mt-14 bg-white rounded-lg shadow-sm p-6 space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 border-b border-gray-300 pb-4">
        Order Summary
      </h2>

      {/* Promo Code */}
      <div className="space-y-2">
        <label className="block text-lg font-medium text-neutral-900">
          Add a Promo Code
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          <input type="text" placeholder="Enter Code here" className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-neutral-900 text-sm focus:outline-none focus:ring-1 focus:ring-[#FF7A18]" value={promoCode} onChange={(e) => setPromoCode(e.target.value)}/>
          <button className="w-full sm:w-auto bg-[#FF7A18] text-white font-semibold px-6 py-2 rounded-md">
            Apply
          </button>
        </div>
      </div>

      {/* Breakdown */}
      <div className="border-b border-slate-300 pb-4 space-y-2 text-sm text-neutral-600 font-medium">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>₦{(subtotal || 0).toLocaleString()}</span>
        </div>

        {orderType === "delivery" && (
          <div className="flex justify-between">
            <span>Delivery Fee</span>
            <span>₦{deliveryFee.toLocaleString()}</span>
          </div>
        )}

        <div className="flex justify-between">
          <span>Service Fee</span>
          <span>₦{serviceFee.toLocaleString()}</span>
        </div>

        <div className="flex justify-between">
          <span>Tax</span>
          <span>₦{tax.toLocaleString()}</span>
        </div>
      </div>

      {/* Total */}
      <div className="flex justify-between items-center text-xl font-bold text-neutral-900">
        <span>Total</span>
        <span>₦{finalTotal.toLocaleString()}</span>
      </div>

      {/* Delivery / Pickup Toggle */}
      <div className="flex bg-gray-200 rounded-md overflow-hidden">
        <button onClick={() => setOrderType("delivery")} className={`flex-1 py-2 text-sm font-semibold text-center ${ orderType === "delivery" ? "bg-[#FF7A18] text-white" : "text-neutral-500" }`}
        >
          Delivery
        </button>
        <button onClick={() => setOrderType("pickup")} className={`flex-1 py-2 text-sm font-semibold text-center ${ orderType === "pickup" ? "bg-gray-400 text-white" : "text-gray-500" }`}
        >
          Pick up
        </button>
      </div>

      {/* Special Instructions */}
      <div className="space-y-2">
        <label className="block text-lg font-medium text-neutral-900">
          Special Instructions
        </label>
        <textarea className="w-full border border-gray-300 rounded-md p-3 text-sm h-24 focus:outline-none focus:ring-1 focus:ring-[#FF7A18]" placeholder="E.g no onion, less spicy..." value={instructions} onChange={(e) => setInstructions(e.target.value)}/>
      </div>

      {/* Checkout */}
      <button onClick={() => onCheckout({ orderType, instructions, finalTotal, })} disabled={subtotal === 0} className="w-full bg-[#FF7A18] text-white font-bold py-3 rounded-md disabled:bg-gray-300 cursor-pointer"
      > 
       Proceed to Checkout
      </button>
    </section>
  );
};

export default OrderSummary;