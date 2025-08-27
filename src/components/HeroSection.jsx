import React from "react";

const HeroSection = () => {
  return (
    <section className="flex items-center justify-between px-16 py-20 bg-gradient-to-r from-blue-50 to-white">
      
      <div className="max-w-xl">
        <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
          biz <br />
          bilan o’ring!
        </h1>
        <p className="mt-4 text-gray-600 text-lg">
          Dasturlashni arzon va sifatli o'qib, o'z karyerangizni quring.
        </p>
        <button className="mt-8 px-6 py-3 bg-blue-500 text-white rounded-full text-lg hover:bg-blue-600 transition">
          Kurslar bilan tanishish
        </button>
      </div>

      {/* Rasm qismi */}
      <div className="max-w-lg">
        <img
          src="./public/img/home.png"
          alt="React.js illustration"
          className="w-full h-auto"
        />
      </div>
    </section>
  );
};

export default HeroSection;
