import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md shadow-blue-100 py-4 px-10 flex items-center justify-between sticky top-0 z-50">
      {/* Logo */}
      <div className="flex items-center">
        <img
          src="/src/assets/kisan1WhiteoverGreen.png"
          alt="Kisan Admin Logo"
          className="h-10 w-auto object-contain drop-shadow-sm"
        />
      </div>

      {/* Menu */}
      <ul className="flex gap-10 text-blue-700 font-semibold text-[20px]">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                : "hover:text-blue-500 transition"
            }
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/brands"
            className={({ isActive }) =>
              isActive
                ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                : "hover:text-blue-500 transition"
            }
          >
            Brands
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/schemes"
            className={({ isActive }) =>
              isActive
                ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                : "hover:text-blue-500 transition"
            }
          >
            Schemes
          </NavLink>
        </li>

      

        {/* New Request Tab */}
        <li>
          <NavLink
            to="/request"
            className={({ isActive }) =>
              isActive
                ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                : "hover:text-blue-500 transition"
            }
          >
            Request
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
