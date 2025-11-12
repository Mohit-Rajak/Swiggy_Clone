import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import '../index.css';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-5 md:px-20 mt-[100px]">
      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 border-b border-gray-700 pb-10">
        
        <div>
          <h2 className="text-white text-lg font-semibold mb-4">Company</h2>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-orange-500">About</a></li>
            <li><a href="/" className="hover:text-orange-500">Careers</a></li>
            <li><a href="/" className="hover:text-orange-500">Team</a></li>
            <li><a href="/" className="hover:text-orange-500">Swiggy One</a></li>
          </ul>
        </div>

        <div>
          <h2 className="text-white text-lg font-semibold mb-4">Contact</h2>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-orange-500">Help & Support</a></li>
            <li><a href="/" className="hover:text-orange-500">Partner with Us</a></li>
            <li><a href="/" className="hover:text-orange-500">Ride with Us</a></li>
          </ul>
        </div>


        <div>
          <h2 className="text-white text-lg font-semibold mb-4">Swiggy.com</h2>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-orange-500">Terms & Conditions</a></li>
            <li><a href="/" className="hover:text-orange-500">Privacy Policy</a></li>
            <li><a href="/" className="hover:text-orange-500">Cookie Policy</a></li>
          </ul>
        </div>

        <div>
          <h2 className="text-white text-lg font-semibold mb-4">Download Now</h2>
          <div className="space-y-3">
            <img
              src="/images/app_store.png"
              alt="Google Play"
              className="w-32 cursor-pointer"
            />
            <img
              src="/images/play_store.png"
              alt="App Store"
              className="w-32 cursor-pointer"
            />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-8 flex flex-col sm:flex-row items-center justify-between text-sm text-gray-500">
        <div className="mb-4 sm:mb-0">
          © {new Date().getFullYear()} Swiggy Clone — MOHIT RAJAK
        </div>

        <div className="flex space-x-4 text-lg">
          <a href="/" className="hover:text-orange-500"><FaFacebookF /></a>
          <a href="/" className="hover:text-orange-500"><FaTwitter /></a>
          <a href="/" className="hover:text-orange-500"><FaInstagram /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
