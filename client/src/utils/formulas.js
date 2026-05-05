// Fungsi hitung Luas Penampang (Area)
export const calculateArea = (diameter) => {
  const radius = diameter / 2;
  return Math.PI * Math.pow(radius, 2);
};

// Fungsi hitung Gaya (Force) -> F = P * A
// P dalam bar (dikonversi ke N/mm2), Area dalam mm2, hasil dalam Newton
export const calculateHydraulicForce = (pressureBar, diameterMm) => {
  const pressureNmm2 = pressureBar / 10; // 1 bar = 0.1 N/mm2
  const area = calculateArea(diameterMm);
  return (pressureNmm2 * area).toFixed(2);
};
