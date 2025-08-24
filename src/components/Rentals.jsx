import React, { useState } from "react";

export default function Rentals() {
  const [rentals, setRentals] = useState(JSON.parse(localStorage.getItem("rentals") || "[]"));
  const [cars, setCars] = useState(JSON.parse(localStorage.getItem("cars") || "[]"));
  const [customers] = useState(JSON.parse(localStorage.getItem("customers") || "[]"));
  const [rental, setRental] = useState({ car: "", customer: "", days: 1 });

  const addRental = () => {
    const newRental = { ...rental, cost: rental.days * 100, date: new Date().toLocaleDateString() };
    const newRentals = [...rentals, newRental];
    setRentals(newRentals);
    localStorage.setItem("rentals", JSON.stringify(newRentals));

    // mark car as booked
    const updatedCars = cars.map(c => c.make + " " + c.model === rental.car ? { ...c, status: "booked" } : c);
    setCars(updatedCars);
    localStorage.setItem("cars", JSON.stringify(updatedCars));

    setRental({ car: "", customer: "", days: 1 });
  };

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">📑 Manage Rentals</h2>

      {/* Form */}
      <div className="bg-white shadow-md rounded-xl p-6 mb-6 flex flex-wrap gap-3">
        <select className="border p-2 rounded-md flex-1" value={rental.car} onChange={e => setRental({ ...rental, car: e.target.value })}>
          <option value="">Select Car</option>
          {cars.filter(c => c.status === "available").map((c, i) => <option key={i}>{c.make} {c.model}</option>)}
        </select>
        <select className="border p-2 rounded-md flex-1" value={rental.customer} onChange={e => setRental({ ...rental, customer: e.target.value })}>
          <option value="">Select Customer</option>
          {customers.map((c, i) => <option key={i}>{c.name}</option>)}
        </select>
        <input type="number" min="1" className="border p-2 rounded-md w-24" value={rental.days} onChange={e => setRental({ ...rental, days: e.target.value })} />
        <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition" onClick={addRental}>+ Add Rental</button>
      </div>

      {/* Table */}
      <div className="bg-white shadow-md rounded-xl p-6 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="p-3">Car</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Days</th>
              <th className="p-3">Cost</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {rentals.map((r, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                <td className="p-3">{r.car}</td>
                <td className="p-3">{r.customer}</td>
                <td className="p-3">{r.days}</td>
                <td className="p-3">R{r.cost}</td>
                <td className="p-3">{r.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
