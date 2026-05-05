import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Import halaman-halaman tool Anda
import Home from "./pages/Home";
import HydroForce from "./pages/HydroForce";
// import AsmeShell from './pages/AsmeShell'; // Jika nanti sudah buat

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
        {/* Navbar Sederhana */}
        <nav className="bg-white shadow-sm border-b sticky top-0 z-10">
          <div className="max-w-5xl mx-auto px-4 py-3 flex justify-between items-center">
            <Link to="/" className="text-xl font-bold text-blue-600">
              Me Calculator<span className="text-gray-400">.tools</span>
            </Link>
            <div className="space-x-4">
              <Link to="/" className="hover:text-blue-600">
                Home
              </Link>
              <Link
                to="/hydro-force"
                className="bg-blue-600 text-white px-3 py-1.5 rounded-md text-sm hover:bg-blue-700"
              >
                Coba Tool
              </Link>
            </div>
          </div>
        </nav>

        {/* Konten Utama */}
        <main className="max-w-5xl mx-auto px-4 py-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/hydro-force" element={<HydroForce />} />
            {/* Tambahkan route baru di sini setiap kali membuat tool baru */}
          </Routes>
        </main>

        {/* Footer untuk SEO dan Link Outbound */}
        <footer className="mt-20 border-t bg-white py-10 text-center text-gray-500 text-sm">
          <p>
            © 2026 BoringEngineer Tools. Membantu Engineer Menghitung Lebih
            Cepat.
          </p>
          <div className="mt-2 space-x-4">
            <a href="#" className="hover:underline">
              About
            </a>
            <a href="#" className="hover:underline">
              Privacy Policy
            </a>
            <a href="#" className="hover:underline">
              Contact
            </a>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
