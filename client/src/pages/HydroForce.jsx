import React, { useState } from "react";
import { calculateHydraulicForce } from "../utils/formulas";

const HydroForce = () => {
  const [pressure, setPressure] = useState("");
  const [diameter, setDiameter] = useState("");
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    const force = calculateHydraulicForce(
      parseFloat(pressure),
      parseFloat(diameter),
    );
    setResult(force);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      {/* SEO Friendly Header */}
      <h1 className="text-3xl font-bold mb-4">
        Kalkulator Gaya Silinder Hidrolik Online
      </h1>
      <p className="text-gray-600 mb-8">
        Hitung gaya output silinder hidrolik berdasarkan tekanan kerja (bar) dan
        diameter piston (mm). Menggunakan rumus standar sistem hidrolik
        industri.
      </p>

      <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
        <div className="mb-4">
          <label className="block mb-2 font-semibold">
            Tekanan Kerja (Bar)
          </label>
          <input
            type="number"
            className="w-full p-2 border rounded"
            value={pressure}
            onChange={(e) => setPressure(e.target.value)}
            placeholder="Contoh: 150"
          />
        </div>
        <div className="mb-6">
          <label className="block mb-2 font-semibold">
            Diameter Piston (mm)
          </label>
          <input
            type="number"
            className="w-full p-2 border rounded"
            value={diameter}
            onChange={(e) => setDiameter(e.target.value)}
            placeholder="Contoh: 50"
          />
        </div>
        <button
          onClick={handleCalculate}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Hitung Gaya (Newton)
        </button>

        {result && (
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded text-center">
            <span className="text-sm text-gray-500 uppercase">Total Gaya:</span>
            <div className="text-2xl font-bold text-green-700">
              {result} Newton
            </div>
            <div className="text-md text-green-600">
              {(result / 9.81).toFixed(2)} Kg-Force
            </div>
          </div>
        )}
      </div>

      {/* Konten Edukasi untuk SEO */}
      <div className="mt-10 prose prose-slate">
        <h2 className="text-xl font-bold">Rumus Perhitungan Hidrolik</h2>
        <p>
          Gaya yang dihasilkan oleh silinder hidrolik dihitung dengan rumus:
        </p>
        <div className="bg-gray-100 p-3 rounded text-center font-mono">
          F = P x A
        </div>
        <p className="text-sm italic">
          Dimana: F = Gaya (Newton), P = Tekanan (N/mm²), A = Luas Penampang
          (mm²)
        </p>
      </div>
    </div>
  );
};

export default HydroForce;
