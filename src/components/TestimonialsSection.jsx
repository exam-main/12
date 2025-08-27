import React from "react";

const TestimonialsSection = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-white to-blue-50 text-center">
      <h2 className="text-4xl font-bold text-gray-900">Izohlar</h2>
      <p className="text-lg text-gray-500 mt-2">
        O’quvchilarimiz tomonidan qoldirilgan izohlar
      </p>

      <div className="mt-12 flex flex-col md:flex-row justify-center gap-6 px-4 max-w-7xl mx-auto">

        {/* Card 1 */}
        <div className="bg-white rounded-xl shadow-md p-6 text-left w-full md:w-1/3">
          <div className="text-4xl text-orange-500 mb-4">“</div>
          <p className="text-gray-800 mb-4">Juda zo’r kurs</p>
          <div className="flex items-center gap-3">
            <img src="/img/user1.png" alt="User" className="w-10 h-10 rounded-full" />
            <div>
              <p className="font-semibold text-sm">Avazbek Joraboyev</p>
              <div className="flex items-center text-yellow-500 text-sm">
                ★★★★★ <span className="text-gray-500 ml-2">5 oy oldin</span>
              </div>
              <p className="text-gray-500 text-sm">HTML CSS kursi o'quvchisi</p>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-xl shadow-md p-6 text-left w-full md:w-1/3">
          <div className="text-4xl text-orange-500 mb-4">“</div>
          <p className="text-gray-800 mb-4">Judaxam zo’r</p>
          <div className="flex items-center gap-3">
            <img src="/img/user2.png" alt="User" className="w-10 h-10 rounded-full" />
            <div>
              <p className="font-semibold text-sm">Eldorbek Baxronov</p>
              <div className="flex items-center text-yellow-500 text-sm">
                ★★★★★ <span className="text-gray-500 ml-2">7 oy oldin</span>
              </div>
              <p className="text-gray-500 text-sm">HTML CSS kursi o'quvchisi</p>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-xl shadow-md p-6 text-left w-full md:w-1/3">
          <div className="text-4xl text-orange-500 mb-4">“</div>
          <p className="text-gray-800 mb-4">Zo’r</p>
          <div className="flex items-center gap-3">
            <img src="/img/user3.png" alt="User" className="w-10 h-10 rounded-full" />
            <div>
              <p className="font-semibold text-sm">Tursunqulov Islom</p>
              <div className="flex items-center text-yellow-500 text-sm">
                ★★★★★ <span className="text-gray-500 ml-2">7 oy oldin</span>
              </div>
              <p className="text-gray-500 text-sm">HTML CSS kursi o'quvchisi</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;
