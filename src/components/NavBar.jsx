import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { cn } from "../lib/utils";
import { Link } from "react-router-dom";

const NavBar = () => {
  const navItems = [
    { name: "Home", path: "/" },
    { name: "Explore", path: "/explore" },
    { name: "My Orders", path: "/orders" },
    { name: "Account", path: "/account" },
  ];

  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isHome) {
      setIsScrolled(true);
      return;
    }
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

    const scrollToWelcome = (e) => {
    e.preventDefault();

    if (location.pathname !== "/welcome") {
      navigate("/welcome", { state: { scrollToWelcome: true } });
    } else {
      const el = document.getElementById("welcome");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToLogin = (e) => {
    e.preventDefault();
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollToLogin: true } });
    } else {
      const el = document.getElementById("login");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
    navigate("/#login");
  };

  return (
    <header className={cn( "fixed top-0 left-0 w-full z-50 flex items-center px-4 md:px-12 transition-all duration-300 gap-10", isScrolled ? "py-3 bg-white shadow-md" : "py-6 bg-white")}>
      <div className="flex justify-start">
        <a href="#welcome" onClick={scrollToWelcome} className="z-50 shrink-0">
          <img src="/chuksLogo.png" alt="Chuks Logo" className="w-32 md:w-44" />
        </a>
      </div>

      <nav className="hidden md:flex items-center justify-center space-x-12 lg:space-x-36 text-neutral-800 font-medium">
        {navItems.map((item) => (
          <NavLink key={item.name} to={item.path} className={({ isActive }) => cn( "transition-colors duration-200 hover:text-[#FF7A18]", isActive && "text-[#FF7A18]")}>
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="flex-1 flex justify-end items-center">
        <button onClick={scrollToLogin} className="hidden md:block px-10 py-2.5 bg-[#FF7A18] rounded-xl hover:bg-[#FF8C30] text-white font-semibold transition-all cursor-pointer">
          Login
        </button>

        <button onClick={() => setIsOpen((prev) => !prev)} className="md:hidden p-2 text-neutral-900 z-50 cursor-pointer"> {isOpen ? <X size={28} /> : <Menu size={28} />} </button>
      </div>

      <div className={cn( "fixed inset-0 bg-white z-40 flex flex-col pt-28 px-10 transition-transform duration-300 md:hidden", isOpen ? "translate-x-0" : "translate-x-full" )}>
        <div className="flex flex-col space-y-8 text-xl font-medium">
          {navItems.map((item) => (
            <NavLink key={item.name} to={item.path} className={({ isActive }) => cn(isActive ? "text-[#FF7A18]" : "text-neutral-900") }>
              {item.name}
            </NavLink>
          ))}

          <button onClick={scrollToLogin} className="w-full text-center text-white py-4 bg-[#FF7A18] rounded-xl mt-4 cursor-pointer">Login</button>
        </div>
      </div>
    </header>
  );
};

export default NavBar;