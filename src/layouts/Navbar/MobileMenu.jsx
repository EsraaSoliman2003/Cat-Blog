import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "./MobileMenu.css";

export default function MobileMenu({ isOpen, setIsOpen, menuRef }) {
  const [isClosing, setIsClosing] = useState(false);

  const links = [
    { name: "home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: "about", path: "/about" },
    { name: "contact", path: "/contact" },
  ];

  // دالة إغلاق آمنة تشغّل أنيميشن الخروج أولًا
  const handleClose = () => {
    setIsClosing(true);
    // مدة الأنيميشن في CSS: 300ms -> اضبطي لو غيرتي المدة
    setTimeout(() => {
      setIsClosing(false);
      setIsOpen(false);
    }, 300);
  };

  // لو المكون مش مفتوح ومش في حالة إغلاق — مفرّغ (منع العرض)

  // listener للنقر خارج القائمة و Escape key
  useEffect(() => {
    function onPointerDown(e) {
      // لو menuRef موجود ومغطي العنصر، وتحقّق إذا العنصر اللي اتنقر مش داخل المينيو
      if (menuRef?.current && !menuRef.current.contains(e.target)) {
        handleClose();
      }
    }

    function onKeyDown(e) {
      if (e.key === "Escape") handleClose();
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuRef]);
  if (!isOpen && !isClosing) return null;

  return (
    <div
      ref={menuRef}
      className={`fixed inset-x-0 top-0 bg-lightBg backdrop-blur-md text-center border-t border-gray-200 shadow-lg py-6 z-50 ${
        isClosing ? "animate-slide-up" : "animate-slide-down"
      }`}
    >
      <nav className="flex flex-col space-y-5 px-4 max-w-md mx-auto">
        {links.map(({ name, path }) => (
          <NavLink
            key={name}
            to={path}
            end
            onClick={handleClose}
            className={({ isActive }) =>
              `relative text-lg font-semibold transition-colors duration-navbar ease-in-out group ${
                isActive ? "text-darkText" : "text-darkText hover:text-darkText"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className="relative z-10">{name}</span>
                <span
                  className={`absolute bottom-0 left-0 h-0.5 bg-darkText transition-all duration-navbar ease-in-out ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </>
            )}
          </NavLink>
        ))}

        <NavLink
          to="/login"
          end
          onClick={handleClose}
          className="relative bg-gradient-to-r from-darkText to-grayText text-lightText hover:text-lightText px-6 py-3 rounded-lg transition-all duration-navbar shadow-md hover:shadow-lg font-semibold overflow-hidden group"
        >
          {() => (
            <>
              <span className="relative z-10">login</span>
              <span className="absolute inset-0 bg-gradient-to-r from-grayText to-darkText opacity-0 group-hover:opacity-100 transition-opacity duration-navbar" />
            </>
          )}
        </NavLink>
      </nav>
    </div>
  );
}
