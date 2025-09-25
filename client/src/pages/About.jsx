import React from "react";

const About = () => {
  return (
    <div className="bg-yellow-50 min-h-screen">
      {/* Page Header */}
      <section className="bg-yellow-600 text-white py-12 sm:py-16 lg:py-20 text-center px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">About Us</h1>
        <p className="mt-4 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
          Making temple visits safer, smoother, and spiritually fulfilling
          through smart crowd management.
        </p>
      </section>

      {/* Mission Section */}
      <section className="py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-yellow-800">Our Mission</h2>
        <p className="mt-4 text-gray-700 leading-relaxed text-sm sm:text-base lg:text-lg">
          Temples are sacred spaces where peace and devotion must never be
          disrupted by overcrowding or chaos. Our mission is to help temples
          manage large crowds efficiently using simple, affordable, and
          technology-driven solutions — while respecting privacy and tradition.
        </p>
      </section>

      {/* Problem and Solution */}
      <section className="py-8 sm:py-12 lg:py-16 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Problem */}
          <div className="text-center lg:text-left">
            <h3 className="text-xl sm:text-2xl font-semibold text-yellow-800">
              The Challenge
            </h3>
            <p className="mt-4 text-gray-700 text-sm sm:text-base lg:text-lg">
              Temples face unpredictable crowds during festivals and daily
              rituals, leading to safety concerns, long queues, and difficulty
              managing devotees. Traditional methods are often slow and
              ineffective in handling modern-day footfalls.
            </p>
          </div>
          {/* Solution */}
          <div className="text-center lg:text-left">
            <h3 className="text-xl sm:text-2xl font-semibold text-yellow-800">
              Our Solution
            </h3>
            <p className="mt-4 text-gray-700 text-sm sm:text-base lg:text-lg">
              We provide a standalone software that uses real-time CCTV
              analysis, lightweight AI models, and on-device forecasting to help
              temples monitor, predict, and manage crowds — all without
              requiring internet or expensive cloud services.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-12 px-6 bg-yellow-100">
        <h2 className="text-3xl font-bold text-center text-yellow-800">
          Our Core Values
        </h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="bg-white p-6 rounded-xl shadow text-center">
            <h3 className="font-semibold text-lg">Simplicity</h3>
            <p className="mt-2 text-gray-600">
              Easy to use for temple staff, no technical knowledge required.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow text-center">
            <h3 className="font-semibold text-lg">Privacy</h3>
            <p className="mt-2 text-gray-600">
              All data stays within the temple premises for complete security.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow text-center">
            <h3 className="font-semibold text-lg">Accessibility</h3>
            <p className="mt-2 text-gray-600">
              Works on low-cost hardware with no internet dependency.
            </p>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="py-16 bg-yellow-600 text-white text-center">
        <h2 className="text-3xl font-bold">Building Safer Pilgrimages</h2>
        <p className="mt-4 max-w-2xl mx-auto">
          With technology rooted in tradition, we aim to ensure every devotee’s
          journey is safe, peaceful, and memorable.
        </p>
      </section>
    </div>
  );
};

export default About;
