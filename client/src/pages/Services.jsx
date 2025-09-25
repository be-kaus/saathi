import React from "react";

const Services = () => {
  return (
    <div className="bg-yellow-50 min-h-screen">
      {/* Header */}
      <section className="bg-yellow-600 text-white py-12 sm:py-16 lg:py-20 text-center px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">Our Services</h1>
        <p className="mt-4 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
          Smart and affordable crowd management solutions designed for temples
          and pilgrimage centers.
        </p>
      </section>

      {/* Services List */}
      <section className="py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Service 1 */}
        <div className="bg-white p-6 rounded-xl shadow text-center hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-yellow-800">
            Standalone Software
          </h3>
          <p className="mt-3 text-gray-600">
            Installed directly on existing temple computers, no internet or
            cloud dependency required.
          </p>
        </div>

        {/* Service 2 */}
        <div className="bg-white p-6 rounded-xl shadow text-center hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-yellow-800">
            Real-Time CCTV Analysis
          </h3>
          <p className="mt-3 text-gray-600">
            AI models count devotees, detect density zones, and monitor safety
            in real time using existing CCTV cameras.
          </p>
        </div>

        {/* Service 3 */}
        <div className="bg-white p-6 rounded-xl shadow text-center hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-yellow-800">
            On-Device Forecasting
          </h3>
          <p className="mt-3 text-gray-600">
            Predicts peak hours and future crowd patterns using temple’s own
            historical data — completely offline.
          </p>
        </div>

        {/* Service 4 */}
        <div className="bg-white p-6 rounded-xl shadow text-center hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-yellow-800">
            Queue & Booking Management
          </h3>
          <p className="mt-3 text-gray-600">
            Smart scheduling system to reduce wait times and manage bookings
            during festivals or peak seasons.
          </p>
        </div>

        {/* Service 5 */}
        <div className="bg-white p-6 rounded-xl shadow text-center hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-yellow-800">
            Emergency Alerts
          </h3>
          <p className="mt-3 text-gray-600">
            Automated alerts for overcrowding or safety hazards, ensuring quick
            action by temple staff.
          </p>
        </div>

        {/* Service 6 */}
        <div className="bg-white p-6 rounded-xl shadow text-center hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-yellow-800">
            Data Privacy & Security
          </h3>
          <p className="mt-3 text-gray-600">
            All data stays inside the temple premises, ensuring 100% privacy and
            zero dependency on external servers.
          </p>
        </div>
      </section>

      {/* Closing Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-yellow-100 text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-yellow-800">
          Empowering Temples with Smart Technology
        </h2>
        <p className="mt-4 text-gray-700 max-w-2xl mx-auto text-sm sm:text-base lg:text-lg">
          From real-time monitoring to future forecasting, our services help
          temples manage devotees safely, affordably, and with complete privacy.
        </p>
      </section>
    </div>
  );
};

export default Services;
