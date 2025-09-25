import React from "react";
import Hero from "./Hero";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      <div>
        <Hero />

        {/* About Section */}
        <section className="py-8 sm:py-12 lg:py-16 bg-white text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-yellow-800">
            The Challenge
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed">
            Temples often face overcrowding, long queues, and safety risks
            during peak pilgrimage seasons. Managing devotees effectively is
            critical for both safety and spiritual experience.
          </p>
        </section>

        {/* Proposed Solution */}
        <section className="py-8 sm:py-12 lg:py-16 bg-yellow-50 px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-yellow-800">
            Our Solution
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
            <div className="p-4 sm:p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
              <h3 className="font-semibold text-base sm:text-lg lg:text-xl text-yellow-800">
                Standalone Software
              </h3>
              <p className="mt-2 text-gray-600 text-sm sm:text-base">
                Installed on existing temple PC, no extra hardware needed.
              </p>
            </div>
            <div className="p-4 sm:p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
              <h3 className="font-semibold text-base sm:text-lg lg:text-xl text-yellow-800">
                Real-Time CCTV Analysis
              </h3>
              <p className="mt-2 text-gray-600 text-sm sm:text-base">
                AI counts people & monitors density zones instantly.
              </p>
            </div>
            <div className="p-4 sm:p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center md:col-span-2 lg:col-span-1">
              <h3 className="font-semibold text-base sm:text-lg lg:text-xl text-yellow-800">
                On-Device Forecasting
              </h3>
              <p className="mt-2 text-gray-600 text-sm sm:text-base">
                Learns from history to predict future crowd patterns.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-8 sm:py-12 lg:py-16 bg-white px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-yellow-800">
            Why It Works
          </h2>
          <ul className="mt-6 max-w-xl mx-auto text-left space-y-3 text-gray-700 text-sm sm:text-base lg:text-lg">
            <li className="flex items-start">
              <span className="text-green-500 mr-2 text-lg">✅</span>
              <span>Works 100% Offline – no internet required</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2 text-lg">✅</span>
              <span>Complete Data Privacy – all data stays inside temple</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2 text-lg">✅</span>
              <span>Low Cost – no cloud or recurring fees</span>
            </li>
          </ul>
        </section>

        {/* Unique Features */}
        <section className="py-8 sm:py-12 lg:py-16 bg-yellow-50 px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-yellow-800">
            Innovation & Uniqueness
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
            <div className="p-4 sm:p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
              <h3 className="font-semibold text-base sm:text-lg lg:text-xl text-yellow-800">
                Optimized for Low-Cost Hardware
              </h3>
              <p className="mt-2 text-gray-600 text-sm sm:text-base">
                Runs on basic computers using YOLO-Nano AI.
              </p>
            </div>
            <div className="p-4 sm:p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
              <h3 className="font-semibold text-base sm:text-lg lg:text-xl text-yellow-800">
                Plug-and-Play Safety
              </h3>
              <p className="mt-2 text-gray-600 text-sm sm:text-base">
                Just connect CCTV and start using instantly.
              </p>
            </div>
            <div className="p-4 sm:p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center md:col-span-2 lg:col-span-1">
              <h3 className="font-semibold text-base sm:text-lg lg:text-xl text-yellow-800">
                Self-Learning Forecasts
              </h3>
              <p className="mt-2 text-gray-600 text-sm sm:text-base">
                Learns unique temple patterns automatically.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-12 sm:py-16 lg:py-20 bg-yellow-600 text-center text-white px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
            Ready to Simplify Crowd Management?
          </h2>
          <p className="mt-4 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
            Contact us today to request a demo.
          </p>
          <button className="mt-6 bg-white text-yellow-700 px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base rounded-lg shadow hover:bg-gray-100 transition-all duration-200 transform hover:scale-105">
            <Link to="/contact">Request Demo</Link>
          </button>
        </section>
      </div>
    </>
  );
};

export default Home;
