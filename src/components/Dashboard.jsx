import React from "react";

export default function Dashboard() {
  const cars = JSON.parse(localStorage.getItem("cars") || "[]");
  const customers = JSON.parse(localStorage.getItem("customers") || "[]");
  const rentals = JSON.parse(localStorage.getItem("rentals") || "[]");

  const stats = [
    { label: "Total Cars", value: cars.length },
    { label: "Customers", value: customers.length },
    { label: "Rentals", value: rentals.length },
  ];

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-8">📊 Dashboard Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-white shadow-md rounded-2xl p-6 flex flex-col items-center justify-center hover:shadow-xl transition"
          >
            <p className="text-xl font-semibold text-gray-700">{stat.label}</p>
            <p className="text-4xl font-bold text-red-600 mt-2">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
