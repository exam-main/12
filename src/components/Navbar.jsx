import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-white px-8 py-4 flex justify-between items-center shadow-sm">
      
      <div className="flex items-center">
       
        <div className="flex items-center space-x-1 text-2xl font-bold mr-18">
          <span className="text-blue-600">iT</span>
          <span className="text-gray-800">live</span>
          <div className="w-1 h-1 bg-blue-500 rounded-full ml-1"></div>
        </div>

        
        <ul className="flex space-x-8 text-sm font-medium text-gray-800">
          <li className="cursor-pointer hover:text-blue-500">Asosiy</li>
          <li className="cursor-pointer hover:text-blue-500">Kurslar</li>
          <li className="cursor-pointer hover:text-blue-500">Biz haqimizda</li>
          <li className="cursor-pointer hover:text-blue-500">Bog'lanish</li>
        </ul>
      </div>

      
      <div className="flex items-center space-x-4">
        <button className="w-9 h-9 bg-white rounded-full shadow flex items-center justify-center">
          <span className="text-gray-700 text-xl">⚙️</span>
        </button>
        <button className="bg-black text-white px-4 py-2 rounded font-medium">Examify</button>
        <button className="bg-blue-500 text-white px-4 py-2 rounded font-semibold hover:bg-blue-600">
          Kirish
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
