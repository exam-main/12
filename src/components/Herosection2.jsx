import React from "react";

const Herosection2 = () => {
  return (
    <section className="flex items-center justify-between px-16 py-20 bg-blue-500 rounded-lg text-white">
      <div className="max-w-xl">
        <h1 className="text-5xl font-extrabold leading-tight">
          Istalgan nuqtadan onlayn <br /> o’qish imkoniyati
        </h1>
        <p className="mt-4 text-lg">
          Biz sizga bu imkoniyatni taqdim qilamiz
        </p>
        <button className="mt-8 px-6 py-3 bg-white text-black rounded-md font-semibold hover:bg-gray-200 transition">
          Ro'yxatdan o'tish
        </button>
      </div>

      <div className="max-w-lg">
        <img
          src="./public/img/3d-img.webp"  
          alt="AI Brain Illustration"
          className="w-full h-auto"
        />
      </div>
    </section>
  );
};

export default Herosection2;
