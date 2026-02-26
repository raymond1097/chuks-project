import { useEffect } from "react";
import Footer from "./Footer";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import { Truck, UtensilsIcon } from "lucide-react";

const WelcomeSection = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollToWelcome) {
      const el = document.getElementById("welcome");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.state]);

  return (
    <section id="welcome" className="min-h-screen bg-white font-sans text-gray-800">
      <div className="flex flex-col lg:flex-row min-h-[90vh]">
        <div className="w-full lg:w-1/2 h-64 lg:h-auto">
          <div className="bg-[url('/welcome2.png')] md:bg-[url('/welcome.png')] w-full h-full bg-center object-cover"/>
        </div>

        <div className="w-full md:w-1/2 px-8 py-5 md:px-18 flex flex-col items-center justify-center">
          <div className="flex justify-between items-center w-full">
            <div className="flex">
              <a href="#welcome" className="z-50 shrink-0">
                <img src="/chuksLogo.png" alt="Chuks Logo" className="w-32 md:w-44" />
              </a>
            </div>
            <Link to="/login" className="border-2 border-blue-400 text-blue-500 px-6 py-1 rounded-md hover:bg-blue-50 transition cursor-pointer">
                Sign In
            </Link>
          </div>

          <div className="mt-14 md:mt-20">
            <h2 className="text-4xl md:text-3xl text-neutral-900 font-bold mb-5 leading-tight">
              Your Authentic Taste of Nigeria
            </h2>
            <p className="text-neutral-900 mb-8 text-base">
              Experience homemade flavors delivered fresh to your desk or home.
              We bring the rich culinary heritage of Nigeria right to your doorstep.
            </p>

            <div className="flex flex-col md:grid md:grid-cols-2 gap-y-4 gap-x-4 mb-10 w-full max-w-xl">
              <div className="bg-gray-100 rounded-lg p-2 md:bg-white flex items-center gap-3">
                <div className="bg-[#FFE1C4] bg-opacity-20 p-3 rounded-xl text-[#FF7A18]">
                  <UtensilsIcon />
                </div>
                <span className="font-semibold text-sm text-gray-800">Freshly Prepared</span>
              </div>

              <div className="bg-gray-100 rounded-lg p-2 md:bg-white flex items-center gap-3">
                <div className="bg-[#FFE1C4] bg-opacity-20 p-3 rounded-xl text-[#FF7A18]">
                  <UtensilsIcon />
                </div>
                <span className="font-semibold text-sm text-gray-800">Support Local Business</span>
              </div>

              <div className="bg-gray-100 rounded-lg p-2 md:bg-white flex items-center gap-3 col-span-2">
                <div className="bg-[#FFE1C4] bg-opacity-20 p-3 rounded-xl text-[#FF7A18]">
                  <Truck />
                </div>
                <span className="font-semibold text-sm text-gray-800">Fast & Reliable Delivery</span>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <Link to="/#home" className="bg-[#FF7A18] w-full text-white font-bold py-3 px-8 rounded-lg hover:bg-[#FF7A18] text-center transition cursor-pointer">
                Start Your Order
              </Link>
              <button className="border border-blue-400 text-blue-500 font-semibold py-3 px-8 rounded-lg hover:bg-blue-50 transition cursor-pointer">
                Learn More About Us
              </button>
            </div>
          </div>

          <div className="hidden md:flex justify-between gap-4 mt-28 mb-14 text-lg text-gray-950 items-center border-t border-gray-300 py-2">
            <span>&copy; {new Date().getFullYear()} Chuks Kitchen.</span>
            <a href="#" className="text-[#64B5F6] text-lg">Privacy Policy</a>
            <a href="#" className="text-[#64B5F6] text-lg">Terms of Service</a>
          </div>
        </div>
      </div>

      <Footer />
    </section>
  );
};

export default WelcomeSection;
