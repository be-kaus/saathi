import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="w-full bg-yellow-50">
      {/* Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
        {/* Left side: Text */}
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-yellow-900 leading-tight">
            Temple & Pilgrimage Crowd Management
          </h1>
          <p className="mt-4 text-gray-700 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto lg:mx-0">
            Manage devotees, bookings, and schedules with ease. Ensure a
            peaceful and safe experience for every pilgrim.
          </p>
          {/* Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
            {/* Get Started → Login Page */}
            <Link
              to="/login"
              className="bg-yellow-600 text-white px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base rounded-lg shadow-md hover:bg-yellow-700 transition-all duration-200 transform hover:scale-105 text-center"
            >
              Get Started
            </Link>

            {/* Learn More → About Page */}
            <Link
              to="/about"
              className="border border-yellow-600 text-yellow-700 px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base rounded-lg hover:bg-yellow-100 transition-all duration-200 transform hover:scale-105 text-center"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Right side: Image */}
        <div className="flex-1 w-full">
          <img
            src="https://imgs.search.brave.com/ky-ioojHbdOShEmcBnJdyj7Nm8FgpYD0rmhgDp1sO1Y/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzE3LzExLzU0Lzk1/LzM2MF9GXzE3MTE1/NDk1MTFfVlNyQWxL/RWM3dlVsR2VQeUVR/SEZsSU16WFpkZW45/Y1cuanBn"
            alt="Temple"
            className="w-full h-48 sm:h-64 md:h-72 lg:h-80 xl:h-96 object-cover rounded-xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
