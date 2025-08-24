import React from "react";
import { Home, Car, Users, ClipboardList, CreditCard } from "lucide-react"; // icons

export default function Sidebar({ setView, view }) {
  const menuItems = [
    { name: "Dashboard", value: "dashboard", icon: <Home size={18} /> },
    { name: "Cars", value: "cars", icon: <Car size={18} /> },
    { name: "Customers", value: "customers", icon: <Users size={18} /> },
    { name: "Rentals", value: "rentals", icon: <ClipboardList size={18} /> },
    { name: "Payments", value: "payments", icon: <CreditCard size={18} /> },
  ];

  return (
    <div className="w-64 h-screen bg-blue-800 text-white flex flex-col shadow-lg">
      <h1 className="text-2xl font-bold p-6 border-b border-white-500">🚗 Car Admin</h1>
      <ul className="flex-1 p-4 space-y-3">
        {menuItems.map((item, i) => (
          <li
            key={i}
            className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all ${
              view === item.value ? "bg-white text-red-600 font-semibold" : "hover:bg-sky-400"
            }`}
            onClick={() => setView(item.value)}
          >
            {item.icon}
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
      <div className="p-4 border-t border-white-500 text-sm opacity-70">
        © 2025 Car Rental
      </div>
    </div>
  );
}
