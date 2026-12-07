"use client";

import { useMemo, useState } from "react";
import { ArrowUpDown, Search, ArrowUpRight } from "lucide-react";
import styles from "./dashboard.module.css";
import { roleMap } from "@/data/Maps";
import Link from "next/link";

const currency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export default function EmployeePerformanceTable({ employees }) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("profit");
  const [direction, setDirection] = useState("desc");

  const rows = useMemo(() => {
    return [...employees]
      .filter((employee) =>
        employee.name.toLowerCase().includes(search.toLowerCase()),
      )
      .sort((a, b) => (a[sortBy] - b[sortBy]) * (direction === "asc" ? 1 : -1));
  }, [employees, search, sortBy, direction]);

  const changeSort = (key) => {
    if (sortBy === key)
      setDirection((value) => (value === "asc" ? "desc" : "asc"));
    else {
      setSortBy(key);
      setDirection("desc");
    }
  };

  const SortHeading = ({ label, field }) => (
    <button className={styles.sortButton} onClick={() => changeSort(field)}>
      {label}
      <ArrowUpDown size={13} />
    </button>
  );

  return (
    <section className={`${styles.panel} ${styles.tablePanel}`}>
      <div className={styles.tableTop}>
        <div className={styles.headingTitle}>
          <span className={styles.headingAccent} />
          <div>
            <h2>All Employees Performance</h2>
            <p>Compare individual sales performance and target achievement</p>
          </div>
        </div>
        <label className={styles.tableSearch}>
          <Search size={16} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search employee..."
          />
        </label>
      </div>

      <div className={styles.tableScroll}>
        <table className={styles.employeeTable}>
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>
                <SortHeading label="Leads Taken" field="leads" />
              </th>
              <th>
                <SortHeading label="Avg Followups" field="followups" />
              </th>
              <th>
                <SortHeading label="Conversion" field="conversions" />
              </th>
              <th>
                <SortHeading label="Conversion Rate" field="conversionRate" />
              </th>
              <th>
                <SortHeading label="Profit" field="profit" />
              </th>
              <th>
                <SortHeading label="Target" field="target" />
              </th>
              <th>Achievement</th>
            </tr>
          </thead>
          <tbody>
            {rows?.map((employee) => {
              const achieved = employee.targetAchievement >= 100;
              return (
                <tr key={employee.id}>
                  <td>
                    <div className={styles.employeeName}>
                      <span
                        className={`${styles.employeeAvatar} ${styles[employee.color]}`}
                      >
                        {employee.initials}
                      </span>
                      <strong>
                        {employee.name} ({roleMap[employee.role]})
                      </strong>
                    </div>
                  </td>
                  <td>{employee.leadsTaken?.toLocaleString("en-IN")}</td>
                  <td>{employee.avgFollowups?.toFixed(1)}</td>
                  <td>{employee.conversion}</td>
                  <td>
                    <strong>{employee.conversionRate.toFixed(1)}%</strong>
                  </td>
                  <td className={styles.profitCell}>
                    {currency(employee.profit)}
                  </td>
                  <td>{currency(employee.target)}</td>
                  <td>
                    <div className={styles.achievement}>
                      <div className={styles.progressTrack}>
                        <span
                          style={{
                            width: `${Math.min(100, employee.targetAchievement)}%`,
                          }}
                        />
                      </div>
                      <small
                        className={achieved ? styles.achieved : styles.behind}
                      >
                        {employee.targetAchievement}%
                      </small>
                    </div>
                  </td>
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr>
                <td colSpan="8" className={styles.emptyState}>
                  No employees match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className={styles.tableFooter}>
        <span>
          Showing {rows.length} of {employees.length} employees
        </span>
        <Link href={"/users"} style={{ textDecoration: "none" }}>
          <span>
            View employee details <ArrowUpRight size={14} />
          </span>
        </Link>
      </div>
    </section>
  );
}
