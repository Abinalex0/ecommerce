import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-white mt-10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
  <p className="text-2xl font-bold ">MegaMart</p>
        <p className="font-semibold mt-4"> Contact Us</p>
        <p>megamart@gmail.com</p>
       
        </div>
      

        <div>
          <h4 className="font-semibold mb-3">Popular Categories</h4>
          <ul className="space-y-1 text-sm">
            <li className="hover:text-blue-600 cursor-pointer">Mobiles</li>
            <li className="hover:text-blue-600 cursor-pointer">Laptops</li>
            <li className="hover:text-blue-600 cursor-pointer">Earphones</li>
            <li className="hover:text-blue-600 cursor-pointer">
              Home Appliances
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Customer Services</h4>
          <ul className="space-y-1 text-sm">
            <li className="hover:text-blue-600 cursor-pointer">About us</li>
            <li className="hover:text-blue-600 cursor-pointer">
              Terms and Conditions
            </li>
            <li className="hover:text-blue-600 cursor-pointer">
              Privacy Policy
            </li>
            <li className="hover:text-blue-600 cursor-pointer">
              Cancellation & Refund Policy
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
