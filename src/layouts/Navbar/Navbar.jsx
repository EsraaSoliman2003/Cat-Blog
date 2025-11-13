import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import DesktopMenu from "./DesktopMenu";
import MobileMenu from "./MobileMenu";
import { Menu } from "lucide-react";
import logo from "../../assets/logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-primary text-lightText transition-all duration-navbar">
      <div className="flex items-center justify-between px-6 py-1 max-w-7xl mx-auto">
        <Link to="/" className="text-2xl font-bold text-primary hover:text-primaryHover transition-colors duration-navbar relative group">
          <img src={logo} alt="logo" loading="lazy" className="h-12 w-auto object-contain" />
        </Link>

        <nav className="hidden md:flex flex-1 justify-center">
          <DesktopMenu />
        </nav>

        <div className="hidden md:flex">
          <Link to="/login" className="bg-lightText text-darkText px-5 py-2.5 rounded-full hover:bg-primaryHover transition-all duration-navbar shadow-glass text-sm font-medium">
            Login
          </Link>
        </div>

        <button
          onClick={() => setIsOpen(prev => !prev)}
          className="md:hidden text-lightText focus:outline-none bg-transparent p-1 rounded-full hover:bg-lightText/10 transition-all duration-navbar"
          aria-label="Toggle menu"
        >
          <Menu size={30} />
        </button>
      </div>

      {/* Mobile Menu */}
      <MobileMenu isOpen={isOpen} setIsOpen={setIsOpen} menuRef={menuRef} />
    </header>
  );
}
