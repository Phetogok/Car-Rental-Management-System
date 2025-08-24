import React, { useState } from "react";

export default function Customers() {
  const [customers, setCustomers] = useState(JSON.parse(localStorage.getItem("customers") || "[]"));
  const [customer, setCustomer] = useState({ name: "", email: "", phone: "" });

  const addCustomer = () => {
    const newCustomers = [...customers, customer];
    setCustomers(newCustomers);
    localStorage.setItem("customers", JSON.stringify(newCustomers));
    setCustomer({ name: "", email: "", phone: "" });
  };

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">👤 Manage Customers</h2>

      {/* Form */}
      <div className="bg-white shadow-md rounded-xl p-6 mb-6 flex flex-wrap gap-3">
        <input className="border p-2 rounded-md flex-1" placeholder="Name" value={customer.name} onChange={e => setCustomer({ ...customer, name: e.target.value })} />
        <input className="border p-2 rounded-md flex-1" placeholder="Email" value={customer.email} onChange={e => setCustomer({ ...customer, email: e.target.value })} />
        <input className="border p-2 rounded-md flex-1" placeholder="Phone" value={customer.phone} onChange={e => setCustomer({ ...customer, phone: e.target.value })} />
        <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition" onClick={addCustomer}>+ Add Customer</button>
      </div>

      {/* Table */}
      <div className="bg-white shadow-md rounded-xl p-6 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Phone</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                <td className="p-3">{c.name}</td>
                <td className="p-3">{c.email}</td>
                <td className="p-3">{c.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
