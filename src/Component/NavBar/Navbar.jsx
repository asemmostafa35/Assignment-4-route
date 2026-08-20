import React, { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import { AuthContext } from "../../Context/AuthContect";

export default function Navbar() {
  const navgit = useNavigate();

  const [isOpen, setIsOpen] = useState(false);

  const { UserToken, setUserToken, UserProfile, setUserProfile } =
    useContext(AuthContext);

  function logOut() {
    localStorage.removeItem("token");

    setUserToken(null);
    setUserProfile(null);

    navgit("/login");
  }

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors duration-200 ${
      isActive ? "text-blue-600 font-bold" : "text-gray-700 hover:text-blue-600"
    }`;

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm fixed w-full top-0 start-0 z-50">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center space-x-3 rtl:space-x-reverse"
        >
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
            ►
          </div>

          <span className="self-center text-xl font-bold whitespace-nowrap text-gray-900 tracking-wide">
            SOCIAL APP
          </span>
        </Link>

        {/* Mobile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
          aria-expanded={isOpen}
        >
          <span className="sr-only">Open main menu</span>

          <svg
            className="w-5 h-5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>

        {/* Menu */}
        <div
          className={`${
            isOpen ? "block" : "hidden"
          } w-full md:flex md:w-auto md:items-center md:space-x-8`}
          id="navbar-default"
        >
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-6 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white">
            {UserToken !== null && (
              <>
                <li>
                  <NavLink to="/home" className={navLinkClass}>
                    Home
                  </NavLink>
                </li>

                <li>
                  <NavLink to="/profile" className={navLinkClass}>
                    Profile
                  </NavLink>
                </li>

                <li>
                  <NavLink to="/change-password" className={navLinkClass}>
                    Change Password
                  </NavLink>
                </li>
              </>
            )}
          </ul>

          {/* Login / Register / Logout */}
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 border-gray-100">
            {UserToken == null ? (
              <>
                <Link
                  to="/login"
                  className="text-sm font-semibold text-gray-700 hover:text-blue-600 transition"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="text-sm font-semibold text-gray-700 hover:text-blue-600 transition"
                >
                  Register
                </Link>
              </>
            ) : (
              <div className="flex flex-wrap gap-3 items-center">
                <span className="truncate max-w-[160px]">
                  Welcome : {UserProfile?.name}
                </span>

                <button
                  onClick={logOut}
                  className="text-sm font-semibold text-gray-700 hover:text-red-600 text-left md:text-center transition cursor-pointer"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
