export const energyData = [
  { month: "Jan", production: 450, consumption: 380, heatPump: 320 },
  { month: "Feb", production: 520, consumption: 420, heatPump: 350 },
  { month: "Mar", production: 680, consumption: 550, heatPump: 310 },
  { month: "Apr", production: 890, consumption: 710, heatPump: 290 },
  { month: "May", production: 950, consumption: 780, heatPump: 270 },
  { month: "Jun", production: 980, consumption: 820, heatPump: 250 },
  { month: "Jul", production: 1020, consumption: 850, heatPump: 230 },
  { month: "Aug", production: 950, consumption: 800, heatPump: 240 },
  { month: "Sep", production: 850, consumption: 720, heatPump: 260 },
  { month: "Oct", production: 650, consumption: 580, heatPump: 290 },
  { month: "Nov", production: 480, consumption: 420, heatPump: 310 },
  { month: "Dec", production: 420, consumption: 370, heatPump: 330 },
];

export const batteryPerformanceData = [
  { year: 2022, capacity: 100, cycles: 0, efficiency: 95, temperature: 25, chargeRate: 90 },
  { year: 2023, capacity: 98.3, cycles: 120, efficiency: 94.2, temperature: 26, chargeRate: 88 },
  { year: 2024, capacity: 96.7, cycles: 240, efficiency: 93.9, temperature: 24, chargeRate: 87 },
  { year: 2025, capacity: 95, cycles: 356, efficiency: 93.5, temperature: 25, chargeRate: 85 },
];

export const batteryDailyUsageData = [
  { time: "00:00", charge: 75 },
  { time: "04:00", charge: 60 },
  { time: "08:00", charge: 45 },
  { time: "12:00", charge: 80 },
  { time: "16:00", charge: 65 },
  { time: "20:00", charge: 90 },
  { time: "23:59", charge: 75 },
];

export const costSavingsData = [
  { system: "Solar", cost: 7500, savings: 30470.7, roi: 306.3 },
  { system: "Battery", cost: 10600, savings: 15369, roi: 44.9 },
  { system: "Heat Pump", cost: 15000, savings: 8970.6, roi: -40.2 },
];

export const efficiencyData = [
  { system: "Solar Panels", efficiency: 21.3, benchmark: 19.5 },
  { system: "Battery Storage", efficiency: 93.9, benchmark: 90.0 },
  { system: "Heat Pump", efficiency: 480, benchmark: 450 },
  { system: "Grid Integration", efficiency: 98.2, benchmark: 96.5 },
  { system: "Energy Management", efficiency: 94.7, benchmark: 92.0 },
];

export const annualSavingsDistribution = [
  { name: "Grid Savings", value: 2180, color: "#0EA5E9" },
  { name: "Feed-in Tariff", value: 280, color: "#8B5CF6" },
  { name: "Heat Pump Savings", value: 890, color: "#22C55E" },
  { name: "EV Charging", value: 304, color: "#F97316" },
];

export const investmentDistribution = [
  { name: "Solar Panels", value: 7500 },
  { name: "Battery System", value: 10600 },
  { name: "Heat Pump", value: 15000 },
];

export const monthlySavingsData = [
  { month: "Jan", savings: 350 },
  { month: "Feb", savings: 420 },
  { month: "Mar", savings: 480 },
  { month: "Apr", savings: 520 },
  { month: "May", savings: 580 },
  { month: "Jun", savings: 620 },
  { month: "Jul", savings: 650 },
  { month: "Aug", savings: 630 },
  { month: "Sep", savings: 580 },
  { month: "Oct", savings: 510 },
  { month: "Nov", savings: 460 },
  { month: "Dec", savings: 380 },
];
