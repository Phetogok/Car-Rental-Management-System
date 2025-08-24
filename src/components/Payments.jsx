import React, { useState } from "react";

export default function Payments() {
  const [payments, setPayments] = useState(JSON.parse(localStorage.getItem("payments") || "[]"));
  const [rentals] = useState(JSON.parse(localStorage.getItem("rentals") || "[]"));
  const [payment, setPayment] = useState({ rental: "", method: "Cash", amount: 0 });

  const addPayment = () => {
    const newPayments = [...payments, { ...payment, date: new Date().toLocaleDateString() }];
    setPayments(newPayments);
    localStorage.setItem("payments", JSON.stringify(newPayments));
    setPayment({ rental: "", method: "Cash", amount: 0 });
  };

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">💳 Manage Payments</h2>

      {/* Form */}
      <div className="bg-white shadow-md rounded-xl p-6 mb-6 flex flex-wrap gap-3">
        <select className="border p-2 rounded-md flex-1" value={payment.rental} onChange={e => setPayment({ ...payment, rental: e.target.value })}>
          <option value="">Select Rental</option>
          {rentals.map((r, i) => <option key={i}>{r.car} - {r.customer}</option>)}
        </select>
        <select className="border p-2 rounded-md flex-1" value={payment.method} onChange={e => setPayment({ ...payment, method: e.target.value })}>
          <option>Cash</option>
          <option>Card</option>
          <option>EFT</option>
        </select>
        <input type="number" className="border p-2 rounded-md w-24" placeholder="Amount" value={payment.amount} onChange={e => setPayment({ ...payment, amount: e.target.value })} />
        <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition" onClick={addPayment}>+ Add Payment</button>
      </div>

      {/* Table */}
      <div className="bg-white shadow-md rounded-xl p-6 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="p-3">Rental</th>
              <th className="p-3">Method</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                <td className="p-3">{p.rental}</td>
                <td className="p-3">{p.method}</td>
                <td className="p-3">R{p.amount}</td>
                <td className="p-3">{p.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
