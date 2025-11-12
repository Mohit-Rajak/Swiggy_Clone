import React, { useState, useEffect } from "react";
import { RxCaretDown } from "react-icons/rx";
import { FaSearch } from "react-icons/fa";
import { RiDiscountPercentFill } from "react-icons/ri";
import { FaUserPlus } from "react-icons/fa";
import { IoCart } from "react-icons/io5";
import { IoIosHelpBuoy } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import "../index.css";

const Header = () => {
  const [toggle, setToggle] = useState(false);

  const showSideMenu = () => setToggle(true);
  const hideSideMenu = () => setToggle(false);

  useEffect(() => {
    document.body.style.overflow = toggle ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [toggle]);

  const links = [
    { icon: <FaSearch />, name: "Search" },
    { icon: <RiDiscountPercentFill />, name: "Offers", sup: "New" },
    { icon: <IoIosHelpBuoy />, name: "Help" },
    { icon: <FaUserPlus />, name: "Sign In" },
    { icon: <IoCart />, name: "Cart", sup: "0" },
  ];

  return (
    <>
      <header className="p-[15px] shadow-xl text-[#686b78] sticky top-0 bg-white z-[9999]">
        <div className="max-w-[1200px] mx-auto flex items-center">
          <div className="w-[100px]">
            <img src="/images/swigylogo.png" className="w-full" alt="Logo" />
          </div>

          <div className="text-[15px] sm:text-[17px]">
            <span className="font-bold border-b-[3px] border-[black]">
              Vijay Nagar
            </span>{" "}
            Indore, Madhya Pradesh
            <RxCaretDown
              onClick={showSideMenu}
              fontSize={25}
              className="font-bold inline text-[#fc8019] cursor-pointer hover:scale-125 transition-transform duration-300"
            />
          </div>

          <nav className="hidden md:flex list-none gap-10 ml-auto text-[18px] font-semibold">
            {links.map((link, index) => (
              <li
                key={index}
                className="cursor-pointer flex hover:text-[#fc8019] items-center gap-2 hover:scale-105 transition-all"
              >
                {link.icon}
                {link.name}
                <sup className="text-red-500">{link.sup}</sup>
              </li>
            ))}
          </nav>
        </div>
      </header>

      {/* UNIQUE SIDEBAR */}
      {toggle && (
        <div
          className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-60 z-[9998] backdrop-blur-sm"
          onClick={hideSideMenu}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-[330px] md:w-[400px] h-full bg-gradient-to-b from-[#ffffffb8] to-[#ffefe0] shadow-2xl rounded-r-2xl absolute top-0 left-0 animate-slideIn border-r border-orange-300 overflow-y-auto scrollbar-hide"
          >
            {/* Sidebar Content */}
            <div className="p-6 pt-[80px] relative">
              {/* Close Button */}
              <IoClose
                onClick={hideSideMenu}
                className="text-3xl text-gray-700 hover:text-[#fc8019] cursor-pointer absolute top-6 right-6 transition-transform hover:rotate-90"
              />

              {/* Location Section */}
              <div className="bg-white/70 backdrop-blur-lg p-4 rounded-xl shadow-inner mb-6">
                <h3 className="font-semibold text-xl">Your Location</h3>
                <p className="text-gray-600 text-sm">
                  Vijay Nagar, Indore, Madhya Pradesh
                </p>
                <button className="bg-[#fc8019] mt-3 text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#e56f0d] transition-all">
                  Change Location
                </button>
              </div>

              {/* Menu Section */}
              <h3 className="text-xl font-semibold mb-3 border-b pb-2 border-orange-300">
                Menu
              </h3>
              <ul className="space-y-3 text-lg text-gray-700">
                {links.map((link, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 group cursor-pointer hover:text-[#fc8019] transition-all hover:translate-x-2"
                  >
                    <span className="text-xl group-hover:animate-bounce">
                      {link.icon}
                    </span>
                    <span>{link.name}</span>
                    <sup className="text-red-500 text-sm">{link.sup}</sup>
                  </li>
                ))}
              </ul>

              {/* Quick Links */}
              <div className="mt-6">
                <h3 className="text-xl font-semibold mb-3 border-b pb-2 border-orange-300">
                  Quick Links
                </h3>
                <ul className="space-y-2 text-gray-700">
                  {["Orders", "Favorites", "Wallet", "Rewards"].map((item) => (
                    <li
                      key={item}
                      className="hover:text-[#fc8019] hover:translate-x-2 transition-all cursor-pointer"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* About Section */}
              <div className="mt-6">
                <h3 className="text-xl font-semibold mb-3 border-b pb-2 border-orange-300">
                  About
                </h3>
                <ul className="space-y-2 text-gray-700">
                  {[
                    "About Swiggy Clone",
                    "Careers",
                    "Privacy Policy",
                    "Terms & Conditions",
                  ].map((item) => (
                    <li
                      key={item}
                      className="hover:text-[#fc8019] hover:translate-x-2 transition-all cursor-pointer"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer */}
              <div className="mt-10 text-sm text-gray-500">
                © 2025 Swiggy Clone by{" "}
                <span className="text-[#fc8019] font-bold">Mohit Rajak</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
