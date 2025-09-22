"use client";
import React from "react";

const chairs = [
  { id: 1, name: "Wooden Chair", price: "$120", img: "/wooden chair.jpeg" },
  { id: 2, name: "Office Chair", price: "$180", img: "/office chair.jpeg" },
  { id: 3, name: "Gaming Chair", price: "$250", img: "/gaming chair.jpeg" },
  { id: 4, name: "Dining Chair", price: "$90", img: "/dining chair.jpeg" },
];

const HomePage = () => {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <h1 className="text-4xl font-bold text-center text-blue-800 mb-8">
        Welcome to Chair Store
      </h1>

      {/* Chairs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-8">
        {chairs.map((chair) => (
          <div
            key={chair.id}
            className="bg-white rounded-xl shadow-md p-4 flex items-center gap-6"
          >
            {/* Image Left */}
            <img
              src={chair.img}
              alt={chair.name}
              className="w-28 h-28 object-cover rounded"
            />

            {/* Content Right */}
            <div>
              <h2 className="text-xl font-semibold">{chair.name}</h2>
              <p className="text-gray-600">{chair.price}</p>
              <button className="mt-3 bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-900">
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default HomePage;
