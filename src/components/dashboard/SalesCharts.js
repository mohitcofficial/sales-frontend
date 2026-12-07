"use client";

import { useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  FunnelChart,
  Funnel,
  LabelList,
} from "recharts";
import { ChevronDown } from "lucide-react";
import styles from "./dashboard.module.css";

const numberFormat = (value) =>
  new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(value);

const currencyFormat = (value) =>
  `₹${new Intl.NumberFormat("en-IN", { notation: "compact", maximumFractionDigits: 1 }).format(value)}`;

export default function SalesCharts({
  weeklyData,
  monthlyData,
  funnelData,
  revenueYear,
  onRevenueYearChange,
  employeeName,
}) {
  const [metric, setMetric] = useState("conversions");
  const metricConfig = {
    leads: {
      label: "Leads",
      color: "#0c1a3c",
      previous: "previousLeads",
      format: numberFormat,
    },
    conversions: {
      label: "Conversions",
      // color: "#fcab14",
      color: "#0c1a3c",
      previous: "previousConversions",
      format: numberFormat,
    },
    profit: {
      label: "Profit",
      // color: "#8b6be8",
      color: "#0c1a3c",
      previous: "previousProfit",
      format: currencyFormat,
    },
  };
  const activeMetric = metricConfig[metric];

  return (
    <div className={styles.chartGrid}>
      <section className={`${styles.panel} ${styles.salesPanel}`}>
        <div className={styles.panelHeading}>
          <div className={styles.headingTitle}>
            <span className={styles.headingAccent} />
            <div>
              <h2>Sales Overview</h2>
              <p>{employeeName || "All employees"} · Weekly performance</p>
            </div>
          </div>
          <div className={styles.segmentedControl}>
            {Object.entries(metricConfig).map(([key, item]) => (
              <button
                key={key}
                className={metric === key ? styles.segmentActive : ""}
                onClick={() => setMetric(key)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.chartLegend}>
          <span>
            <i className={styles.legendNavy} /> This Month
          </span>
          <span>
            <i className={styles.legendOrange} /> Previous Month
          </span>
        </div>
        <div className={styles.lineChart}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={weeklyData}
              margin={{ top: 12, right: 14, left: 0, bottom: 0 }}
            >
              <CartesianGrid
                stroke="#e9edf4"
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis
                dataKey="week"
                tick={{ fill: "#738198", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={activeMetric.format}
                tick={{ fill: "#738198", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={58}
              />
              <Tooltip
                formatter={(value) => activeMetric.format(value)}
                contentStyle={{
                  borderRadius: 10,
                  border: "1px solid #e7ebf2",
                  fontSize: 12,
                }}
              />
              <Line
                type="monotone"
                dataKey={metric}
                name="This month"
                stroke={activeMetric.color}
                strokeWidth={3}
                dot={{ r: 4, fill: activeMetric.color, strokeWidth: 0 }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey={activeMetric.previous}
                name="Previous month"
                stroke="#fcab14"
                strokeWidth={2.5}
                dot={{ r: 3, fill: "#fcab14", strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className={`${styles.panel} ${styles.revenuePanel}`}>
        <div className={styles.panelHeading}>
          <div className={styles.headingTitle}>
            <span className={styles.headingAccent} />
            <div>
              <h2>Monthly Revenue</h2>
              <p>Year-on-year comparison</p>
            </div>
          </div>
          <label className={styles.yearSelect}>
            <select
              value={revenueYear}
              onChange={(event) => onRevenueYearChange(event.target.value)}
            >
              {[2024, 2025, 2026, 2027].map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
            <ChevronDown size={14} />
          </label>
        </div>
        <div className={styles.chartLegend}>
          <span>
            <i className={styles.legendNavy} /> {revenueYear}
          </span>
        </div>
        <div className={styles.barChart}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={monthlyData}
              margin={{ top: 12, right: 4, left: -8, bottom: 0 }}
              barGap={5}
            >
              <CartesianGrid
                stroke="#e9edf4"
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                tick={{ fill: "#738198", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={currencyFormat}
                tick={{ fill: "#738198", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                width={52}
              />
              <Tooltip
                formatter={(value) => currencyFormat(value)}
                contentStyle={{ borderRadius: 10, border: "1px solid #e7ebf2" }}
              />
              <Bar
                dataKey="thisYear"
                name={revenueYear}
                fill="#0c1a3c"
                radius={[4, 4, 0, 0]}
              />
              {/* <Bar dataKey="lastYear" name={Number(revenueYear) - 1} fill="#fcab14" radius={[4, 4, 0, 0]} /> */}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className={`${styles.panel} ${styles.funnelPanel}`}>
        <div className={styles.panelHeading}>
          <div className={styles.headingTitle}>
            <span className={styles.headingAccent} />
            <div>
              <h2>Lead Funnel</h2>
              <p>Lead journey breakdown</p>
            </div>
          </div>
        </div>
        <div className={styles.funnelContent}>
          <div className={styles.funnelChart}>
            <ResponsiveContainer width="100%" height="100%">
              <FunnelChart>
                <Tooltip formatter={(value) => numberFormat(value)} />
                <Funnel dataKey="value" data={funnelData} isAnimationActive>
                  <LabelList
                    position="center"
                    fill="#fff"
                    stroke="none"
                    dataKey="value"
                    formatter={numberFormat}
                  />
                </Funnel>
              </FunnelChart>
            </ResponsiveContainer>
          </div>
          <div className={styles.funnelLabels}>
            {funnelData.map((item, index) => (
              <div className={styles.funnelLabel} key={item.name}>
                <i style={{ background: item.fill }} />
                <div>
                  <span>{item.name}</span>
                  <strong>{numberFormat(item.value)}</strong>
                  {index > 0 && (
                    <small>
                      {funnelData[0].value
                        ? `${((item.value / funnelData[0].value) * 100).toFixed(1)}% of leads`
                        : "0% of leads"}
                    </small>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
