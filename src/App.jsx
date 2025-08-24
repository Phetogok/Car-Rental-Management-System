import { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Cars from "./components/Cars";
import Customers from "./components/Customers";
import Rentals from "./components/Rentals";
import Payments from "./components/Payments";

function App() {
  const [view, setView] = useState("dashboard");
  
  return (
   <div className="flex">
      <Sidebar setView={setView} />
      <div className="flex-1 bg-secondary min-h-screen">
        {view === "dashboard" && <Dashboard />}
        {view === "cars" && <Cars />}
        {view === "customers" && <Customers />}
        {view === "rentals" && <Rentals />}
        {view === "payments" && <Payments />}
      </div>
    </div>
  );
}

export default App;
