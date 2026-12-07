export const EMPLOYEES = [
  { id: "aman", name: "Aman Sharma", initials: "AS", color: "violet", target: 250000 },
  { id: "riya", name: "Riya Kapoor", initials: "RK", color: "blue", target: 200000 },
  { id: "divyansh", name: "Divyansh Patel", initials: "DP", color: "orange", target: 200000 },
  { id: "neha", name: "Neha Kumari", initials: "NK", color: "green", target: 180000 },
  { id: "sahil", name: "Sahil Prakash", initials: "SP", color: "violet", target: 150000 },
];

export const getDateInputValue = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

// Replace this mock-data builder with your reporting API response when ready.
export function buildDashboardData({
  dateFrom,
  dateTo,
  employeeId,
  revenueYear,
  refreshKey = 0,
}) {
  const from = new Date(`${dateFrom}T00:00:00`);
  const to = new Date(`${dateTo}T23:59:59`);
  const safeDays = Math.max(1, Math.ceil((to - from) / 86400000) + 1);
  const periodFactor = Math.min(1.45, Math.max(0.25, safeDays / 30));
  const refreshFactor = 1 + (refreshKey % 3) * 0.015;

  const baseRows = [
    { ...EMPLOYEES[0], leads: 320, followups: 2.8, conversions: 90, profit: 245000, revenue: 390000 },
    { ...EMPLOYEES[1], leads: 284, followups: 2.5, conversions: 68, profit: 198000, revenue: 325000 },
    { ...EMPLOYEES[2], leads: 276, followups: 2.3, conversions: 64, profit: 185000, revenue: 310000 },
    { ...EMPLOYEES[3], leads: 240, followups: 2.1, conversions: 57, profit: 162000, revenue: 275000 },
    { ...EMPLOYEES[4], leads: 198, followups: 1.9, conversions: 33, profit: 120000, revenue: 210000 },
  ];

  const employeeRows = baseRows
    .filter((row) => employeeId === "all" || row.id === employeeId)
    .map((row) => {
      const leads = Math.max(1, Math.round(row.leads * periodFactor * refreshFactor));
      const conversions = Math.max(0, Math.round(row.conversions * periodFactor * refreshFactor));
      const profit = Math.round(row.profit * periodFactor * refreshFactor);
      const revenue = Math.round(row.revenue * periodFactor * refreshFactor);
      return {
        ...row,
        leads,
        conversions,
        profit,
        revenue,
        conversionRate: (conversions / leads) * 100,
        targetAchievement: (profit / Math.max(1, row.target * periodFactor)) * 100,
        target: Math.round(row.target * periodFactor),
      };
    });

  const totals = employeeRows.reduce(
    (acc, row) => ({
      leads: acc.leads + row.leads,
      conversions: acc.conversions + row.conversions,
      revenue: acc.revenue + row.revenue,
      profit: acc.profit + row.profit,
      target: acc.target + row.target,
    }),
    { leads: 0, conversions: 0, revenue: 0, profit: 0, target: 0 }
  );

  const weeks = ["W1", "W2", "W3", "W4", "W5"];
  const weekWeights = [0.18, 0.22, 0.2, 0.24, 0.16];
  const weeklyData = weeks.map((week, index) => {
    const leads = Math.round(totals.leads * weekWeights[index]);
    const conversions = Math.round(totals.conversions * weekWeights[index]);
    const revenue = Math.round(totals.revenue * weekWeights[index]);
    return {
      week,
      range: ["1–7", "8–14", "15–21", "22–28", "29–31"][index],
      leads,
      conversions,
      revenue,
      previousLeads: Math.round(leads * 0.86),
      previousConversions: Math.round(conversions * 0.91),
      previousRevenue: Math.round(revenue * 0.88),
    };
  });

  const year = Number(revenueYear);
  const monthlyData = Array.from({ length: 12 }, (_, index) => {
    const seasonal = [0.72, 0.78, 0.83, 0.9, 0.94, 0.88, 0.91, 0.97, 1.02, 1.08, 1.14, 1.22][index];
    const yearFactor = year === new Date().getFullYear() ? 0.92 : year === new Date().getFullYear() - 1 ? 0.84 : 0.76;
    const base = Math.round((totals.revenue || 100000) * seasonal * yearFactor * 0.42);
    return {
      month: new Date(2000, index, 1).toLocaleString("en-IN", { month: "short" }),
      thisYear: base,
      lastYear: Math.round(base * (0.78 + (index % 3) * 0.035)),
    };
  });

  const interested = Math.round(totals.leads * 0.594);
  const funnelData = [
    { name: "Leads", value: totals.leads, fill: "#0c1a3c" },
    { name: "Interested", value: interested, fill: "#fcab14" },
    { name: "Converted", value: totals.conversions, fill: "#8b6be8" },
  ];

  return {
    employeeRows,
    weeklyData,
    monthlyData,
    funnelData,
    kpis: {
      ...totals,
      conversionRate: totals.leads ? (totals.conversions / totals.leads) * 100 : 0,
      targetAchievement: totals.target ? (totals.profit / totals.target) * 100 : 0,
    },
  };
}
