import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const tools = [
    {
      title: "Kalkulator Gaya Hidrolik",
      desc: "Hitung gaya silinder berdasarkan tekanan dan diameter piston.",
      path: "/hydro-force",
      icon: "⚙️",
    },
    // Nanti tambah tool lain di sini
  ];

  return (
    <div className="text-center">
      <h1 className="text-4xl font-extrabold mb-4">Engineering Toolbox</h1>
      <p className="text-xl text-gray-600 mb-12">
        Kumpulan tool teknis gratis untuk Engineer dan Mahasiswa Teknik.
      </p>

      <div className="grid md:grid-grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool, index) => (
          <Link
            key={index}
            to={tool.path}
            className="p-6 bg-white border rounded-xl shadow-sm hover:shadow-md hover:border-blue-300 transition text-left group"
          >
            <div className="text-3xl mb-3">{tool.icon}</div>
            <h2 className="text-xl font-bold group-hover:text-blue-600">
              {tool.title}
            </h2>
            <p className="text-gray-500 mt-2 text-sm">{tool.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;
