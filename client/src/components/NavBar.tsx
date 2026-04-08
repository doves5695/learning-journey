import clsx from "clsx";
import { NavLink } from "react-router-dom";

const NavBar = () => {
  const navItems = [
    { path: "/", label: "about" },
    { path: "/resume", label: "resume" },
    { path: "/portfolio", label: "portfolio" },
  ];
  return (
    <nav className="fixed left-0 bottom-0 w-full z-[5] bg-onyx border-[1px] border-solid border-jet rounded-tl-2xl rounded-tr-2xl">
      <ul className="flex items-center justify-center px-2.5 flex-wrap">
        {navItems.map((item, idx) => (
          <li className="py-5 px-1.5" key={idx}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                clsx(
                  isActive ? "text-orange-yellow-crayola" : "text-light-gray",
                )
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default NavBar;
