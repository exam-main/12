import React from "react";

export default function CoursesSection() {
  return (
    <section className="bg-gradient-to-r from-white to-yellow-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Ommabop kurslar */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Ommabop kurslar</h2>
          <p className="text-gray-600 mb-6 max-w-3xl mx-auto">
            Kasbga yo'naltirilgan amaliy mashg'ulotlar yordamida tez va samarali
            ravishda mutaxassislar safiga qo'shiling. Har bir mashg'ulot sohaning
            yetakchi mutaxassislari tomonidan eng zamonaviy o'quv dasturi asosida
            tayyorlangan.
          </p>
          <button className="bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg shadow-md hover:bg-blue-700 transition">
            Barcha kurslar
          </button>
        </div>

        {/* Ko’proq ko’rish tugmasi */}
        <div className="flex justify-center mb-16">
          <button className="bg-blue-600 text-white font-semibold px-6 py-2 rounded-full shadow-md hover:bg-blue-700 transition">
            KO’PROQ KO’RISH
          </button>
        </div>

        {/* Bizga qo'shiling */}
        <div>
          <h2 className="text-4xl font-bold mb-4">Bizga qo'shiling</h2>
          <p className="text-gray-500 mb-10 max-w-3xl">
            Bizning safimizga nafaqat o’rganuvchi balki yetarlicha tajribangiz
            bo’lsa mentor sifatida ham qo’shilishingiz mumkin.
          </p>

          <div className="flex flex-col md:flex-row md:space-x-16 gap-10">
            {/* O'quvchi */}
            <div className="flex-1 bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-bold text-xl mb-2">O'quvchimisiz?</h3>
              <p className="mb-4">
                Agarda o’quvchi bo’lsangiz bizning xalqaro darajadagi tajribali
                mentorlarimizga shogird bo’ling
              </p>
              <button className="bg-blue-600 text-white font-semibold px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition">
                Boshlash
              </button>
            </div>

            {/* Mentor */}
            <div className="flex-1 bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-bold text-xl mb-2">Mentormisiz?</h3>
              <p className="mb-4">
                Bizning mualliflar jamoamizga qo’shilib, o’z tajribangizni boshqalar
                bilan oson va qulay platforma orqali ulashing
              </p>
              <button className="bg-blue-600 text-white font-semibold px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition">
                Boshlash
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
