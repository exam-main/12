import React from "react";

const MentorsSection = () => {
  return (
    <section className="py-16 bg-white text-center">
      <h2 className="text-4xl font-bold text-gray-900">Tajribali Mentorlar</h2>
      <p className="text-lg text-gray-500 mt-4">
        Barcha kurslarimiz tajribali mentorlar tomonidan tayyorlangan
      </p>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto px-4">

        {/* Mentor 1 */}
        <div className="rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 bg-white">
          <img
            src="./public/img/download (1).png"
            alt="Mentor 1"
            className="w-full h-80 object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-semibold text-gray-800">Mentor 1</h3>
          </div>
        </div>

        {/* Mentor 2 */}
        <div className="rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 bg-white">
          <img
            src="./public/img/download (2).png"
            alt="Mentor 2"
            className="w-full h-80 object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-semibold text-gray-800">Mentor 2</h3>
          </div>
        </div>

        {/* Mentor 3 */}
        <div className="rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 bg-white">
          <img
            src="./public/img/download (3).png"
            alt="Mentor 3"
            className="w-full h-80 object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-semibold text-gray-800">Mentor 3</h3>
          </div>
        </div>

        {/* Mentor 4 */}
        <div className="rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 bg-white">
          <img
            src="./public/img/download (1).png"
            alt="Mentor 4"
            className="w-full h-80 object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-semibold text-gray-800">Mentor 4</h3>
          </div>
        </div>

      </div>
    </section>
  );
};

export default MentorsSection;
