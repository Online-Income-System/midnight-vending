import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

export default function Layout() {
  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen bg-ink-900 text-slate-200 selection:bg-neon-pink/30 selection:text-white overflow-x-hidden">
        <Navbar />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
}
