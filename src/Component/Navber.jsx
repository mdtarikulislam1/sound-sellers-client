import React from "react";
import { FaHeart } from "react-icons/fa6";
import { FaShoppingCart } from "react-icons/fa";

export default function Navber() {
  return (
    <div>
      <div className="navbar max-w-[1320px] mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow text-gray-800"
            >
              <li>
                <a>Marketplace</a>
                <ul className="p-2">
                  <li>
                    <a>Submenu 1</a>
                  </li>
                  <li>
                    <a>Submenu 2</a>
                  </li>
                </ul>
              </li>
              <li>
                <a>Studeo</a>
                <a>About</a>
                <a>Contact</a>
              </li>
            </ul>
          </div>
        <div className="items-center gap-2 hidden lg:flex">
              <img
            className="w-16 h-10"
            src="https://i.ibb.co.com/mCsNZsG7/images-removebg-preview.png"
            alt="Company logo"
          />
          <h1 className="text-3xl font-bold text-gray-600">Sound seelers</h1>
        </div>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 text-gray-800">
            <li>
              <details>
                <summary>Marketplace</summary>
                <ul className="p-2">
                  <li>
                    <a>Submenu 1</a>
                  </li>
                  <li>
                    <a>Submenu 2</a>
                  </li>
                </ul>
              </details>
            </li>
            <li>
              <a>Studeo</a>
            </li>
            <li>
              <a>About</a>
            </li>
            <li>
              <a>Contact</a>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <div className="flex gap-3 items-center">
            <div className="relative inline-block">
              {/* Badge */}
              <p className="absolute -top-2 -right-2 border border-[#78350F] bg-white text-[#78350F] rounded-full w-4 h-4 flex items-center justify-center text-[10px]">
                3
              </p>

              {/* Heart Icon */}
              <div>
                <FaHeart color="#78350F" size={25} />
              </div>
            </div>
            <div className="relative inline-block">
              {/* Badge */}
              <p className="absolute -top-2 -right-2 border border-[#78350F] bg-white text-[#78350F] rounded-full w-4 h-4 flex items-center justify-center text-[10px]">
                2
              </p>

              {/* Heart Icon */}
              <div>
                <FaShoppingCart color="#78350F" size={25} />
              </div>
            </div>
            {/* Profile */}
            <ul className="menu menu-horizontal px-1">
              <li>
                <details>
                  <summary>
                    <div className="avatar avatar-placeholder mr-2">
                      <div className="bg-neutral text-neutral-content w-8 rounded-full">
                        <span className="text-xs">UI</span>
                      </div>
                    </div>
                  </summary>
                  <ul className="p-2 inline-block">
                    <li>
                      <a className="text-nowrap md:hidden ">Sell Your Gear</a>
                    </li>
                    <li>
                      <a>Submenu</a>
                    </li>
                    <li>
                      <a>Submenu</a>
                    </li>
                  </ul>
                </details>
              </li>
            </ul>
            {/* btn */}
            <button className="bg-yellow-800 py-2 px-3 rounded-3xl hidden md:flex text-gray-50">Sell your gear</button>
          </div>
        </div>
      </div>
    </div>
  );
}
