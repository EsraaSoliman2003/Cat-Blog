import { NavLink } from "react-router-dom";
import { useAuthStore } from "../../features/Auth/store";

export default function DesktopMenu() {
  const user = useAuthStore((state) => state.user);

  const links = [
    { name: "home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: "about", path: "/about" },
    { name: "contact", path: "/contact" },
  ];

  return (
    <div className="flex items-center gap-8">
      {links.map(({ name, path }) => (
        <NavLink
          key={name}
          to={path}
          end
          className={({ isActive }) =>
            `
            relative font-medium transition-colors duration-navbar group 
            ${
              isActive
                ? "text-lightText hover:text-lightText"
                : "text-darkText  hover:text-lightText"
            }
            `
          }
        >
          {({ isActive }) => (
            <>
              {name}
              <span
                className={`absolute left-0 bottom-0 h-[2px] bg-lightText hover:hover:text-lightText transition-all duration-navbar ${
                  isActive ? "w-full" : "w-0 group-hover:w-full"
                }`}
              ></span>
            </>
          )}
        </NavLink>
      ))}

      {!user && null}
    </div>
  );
}
