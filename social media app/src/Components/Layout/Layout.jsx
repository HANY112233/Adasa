import React from "react";
import Navbar from "./../Navbar/Navbar";
import Footer from "./../Footer/Footer";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <Navbar />
      <div className="container w-[80%] m-auto p-8 text-3xl text-black-50  min-h-screen">
        <Outlet />
      </div>
      <Footer />
    </>
  );
}
