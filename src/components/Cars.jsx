import React, { useState } from "react";

export default function Cars() {
  const [cars, setCars] = useState(JSON.parse(localStorage.getItem("cars") || "[]"));
  const [car, setCar] = useState({ make: "", model: "", plate: "", status: "available" });

  const addCar = () => {
    const newCars = [...cars, car];
    setCars(newCars);
    localStorage.setItem("cars", JSON.stringify(newCars));
    setCar({ make: "", model: "", plate: "", status: "available" });
  };

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">🚘 Manage Cars</h2>

      {/* Form */}
      <div className="bg-white shadow-md rounded-xl p-6 mb-6 flex flex-wrap gap-3">
        <input className="border p-2 rounded-md flex-1" placeholder="Make" value={car.make} onChange={e => setCar({ ...car, make: e.target.value })} />
        <input className="border p-2 rounded-md flex-1" placeholder="Model" value={car.model} onChange={e => setCar({ ...car, model: e.target.value })} />
        <input className="border p-2 rounded-md flex-1" placeholder="Plate" value={car.plate} onChange={e => setCar({ ...car, plate: e.target.value })} />
        <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition" onClick={addCar}>+ Add Car</button>
      </div>

      {/* Table */}
      <div className="bg-white shadow-md rounded-xl p-6 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="p-3">Make</th>
              <th className="p-3">Model</th>
              <th className="p-3">Plate</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((c, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                <td className="p-3">{c.make}</td>
                <td className="p-3">{c.model}</td>
                <td className="p-3">{c.plate}</td>
                <td className="p-3">{c.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
