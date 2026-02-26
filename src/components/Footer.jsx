import { ArrowUp } from "lucide-react"

const Footer = () => {
  return (
    <footer className="hidden md:block bg-[#6B4226] text-white relative">
      <div className="w-full mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">

        <div>
          <a href="#"><img src="/chuksLogo.png" alt="Chuks Logo"  className='mb-4'/></a>
          <p className="text-xl leading-relaxed text-gray-200">
          Bringing the authentic <br />
          flavors of Nigerian <br />
          home cooking to your <br />
          table, with passion <br />
          and care.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-200">
          <li><a href="#" className="hover:text-[#FF7A18]">Home</a></li>
          <li><a href="#" className="hover:text-[#FF7A18]">Explore</a></li>
          <li><a href="#" className="hover:text-[#FF7A18]">My Order</a></li>
          <li><a href="#" className="hover:text-[#FF7A18]">Account</a></li>
          <li><a href="#" className="hover:text-[#FF7A18]">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-2 text-sm text-gray-200">
          <li>+234 801 234 5678</li>
          <li>hello@chuckskitchen.com</li>
          <li>123 Taste Blvd, Lagos, Nigeria</li>
          </ul>
        </div>

        <div>
          <ul className="space-y-2 text-sm text-gray-200">
          <li><a href="#" className="hover:text-[#FF7A18]">Facebook</a></li>
          <li><a href="#" className="hover:text-[#FF7A18]">Twitter</a></li>
          <li><a href="#" className="hover:text-[#FF7A18]">LinkedIn</a></li>
          <li><a href="#" className="hover:text-[#FF7A18]">Instagram</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-300">
        <p>&copy; {new Date().getFullYear()} Lift Media. All rights reserved.</p>
      </div>

      <button id='hero' onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="absolute bottom-6 right-6 bg-blue-500 hover:bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition">
      <ArrowUp />
      </button>
    </footer>
  )
}

export default Footer