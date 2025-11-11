import React from "react";
import slider from "../Assets/slider1.webp";
const Hero = () => {
  return (
    <div className="mt-10 relative">
      <img src={slider} alt=""/>
      {/* <div className="absolute  bg-opacity-40 flex flex-col justify-center items-center text-black ">
    <h6 className="text-2xl mb-2 ">New Arrival</h6>
    <h2 className='text-4xl'>Qilive headphones</h2>
    <span className='text-blue-600'>Aspire to fit different head sizes and shapes</span>
    
  </div> */}
      <div className="absolute inset-0 flex justify-end items-center pr-12 pt-10">
        <div className="mr-10 text-right max-w-md">
          <p className="text-xl md:text-2xl font-semibold text-gray-800 mb-4">
            New Arrival
          </p>
          <h2 className="md:text-5xl font-semibold text-blue-600 mb-6">Qilive headphones </h2>
          <p className="md:text-xl text-gray-600 mb-6 ">
            Aspire to fit different head sizes and shapes
          </p>
          {/* <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Shop Now
          </button> */}
          
        </div>
      </div>
    </div>
  );
};

export default Hero;
