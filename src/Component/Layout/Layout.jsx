import React from "react";
import Navbar from "../NavBar/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "../Footer/Footer";

// في ملف App.jsx أو Layout.jsx
export default function Layout() {
  return (
    <>
      <Navbar />
      {/* إضافة pt-16 تعطي مسافة علوية تساوي ارتفاع الناف بار بالضبط */}
      <main className="pt-16">
        <Outlet />
      </main>
    </>
  );
}
