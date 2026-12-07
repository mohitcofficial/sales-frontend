"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { DateRange } from "react-date-range";

import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

import {
  Add,
  CalendarMonth,
  Close,
  FilterAltOutlined,
  Refresh,
  GroupsOutlined,
  TrendingUp,
} from "@mui/icons-material";

import classes from "./LeadContainer.module.css";

import { getDate } from "@/utils/convertDate";
import LeadsApiServices from "@/services/api/Lead.api.services";
import AdminApiServices from "@/services/api/Admin.api.services";

import CustomSkeleton from "../CustomSkeleton";
import PaginatedTable from "../table/PaginatedTable";
import Loader from "@/utils/Loader";

import toast from "react-hot-toast";

const getLocalDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const today = new Date();

const initialDateRange = [
  {
    startDate: new Date(today.getFullYear(), today.getMonth(), 1),
    endDate: today,
    key: "selection",
  },
];

const statusOptions = [
  { value: "new", label: "New" },
  { value: "interested", label: "Interested" },
  { value: "not_interested", label: "Not Interested" },
  { value: "unreachable", label: "Unreachable" },
  { value: "converted", label: "Converted" },
];

function LeadContainer() {
  const [dateRange, setDateRange] = useState(initialDateRange);
  const [appliedDateRange, setAppliedDateRange] = useState(initialDateRange);

  const [showDatePicker, setShowDatePicker] = useState(false);

  const [leadData, setLeadData] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [loading, setLoading] = useState(true);
  const [loading2, setLoading2] = useState(false);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(25);
  const [totalLeads, setTotalLeads] = useState(0);

  const [statusFilter, setStatusFilter] = useState("");
  const [assignedToFilter, setAssignedToFilter] = useState("");

  const totalPages = Math.max(1, Math.ceil(totalLeads / limit));

  const hasActiveFilters = Boolean(statusFilter || assignedToFilter);

  const fetchLeadsData = useCallback(async () => {
    setLoading(true);

    try {
      const data = await LeadsApiServices.getLeads({
        startDate: getLocalDate(appliedDateRange[0].startDate),
        endDate: getLocalDate(appliedDateRange[0].endDate),
        status: statusFilter,
        assignedTo: assignedToFilter,
        page,
        limit,
      });

      setLeadData(data?.leads || []);
      setTotalLeads(data?.total || 0);
    } catch (error) {
      console.error("Error fetching leads:", error);
      toast.error(error?.response?.data?.message || "Failed to fetch leads");
    } finally {
      setLoading(false);
    }
  }, [appliedDateRange, statusFilter, assignedToFilter, page, limit]);

  useEffect(() => {
    fetchLeadsData();
  }, [fetchLeadsData]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this lead?")) {
      return;
    }

    setLoading2(true);

    try {
      const data = await LeadsApiServices.deleteLead(id);

      toast.success(data?.message || "Lead deleted successfully");

      // If the last lead on a page was deleted, go to the previous page.
      if (leadData.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      } else {
        await fetchLeadsData();
      }
    } catch (error) {
      console.error("Error deleting lead:", error);
      toast.error(error?.response?.data?.message || "Failed to delete lead");
    } finally {
      setLoading2(false);
    }
  };

  const handleAssignSelf = async (leadId) => {
    try {
      const data = await LeadsApiServices.assignSelf(leadId);

      toast.success(data?.message || "Lead Assigned successfully To You");
      await fetchLeadsData();
    } catch (error) {
      console.error("Error deleting lead:", error);
      toast.error(error?.response?.data?.message || "Failed to assign lead");
    } finally {
      setLoading2(false);
    }
  };

  const handleApplyDateRange = () => {
    console.log(dateRange);
    setAppliedDateRange(dateRange);
    setPage(1);
    setShowDatePicker(false);
  };

  const handleResetFilters = () => {
    setStatusFilter("");
    setAssignedToFilter("");
    setDateRange(initialDateRange);
    setAppliedDateRange(initialDateRange);
    setPage(1);
    setShowDatePicker(false);
  };

  const selectedStatus = useMemo(
    () => statusOptions.find((item) => item.value === statusFilter),
    [statusFilter],
  );

  return (
    <div className={classes.container}>
      {loading2 && <Loader />}

      {/* HEADER */}
      <div className={classes.header}>
        <div className={classes.heading}>
          <div className={classes.titleRow}>
            <h2>Lead Management</h2>
            <span className={classes.countBadge}>{totalLeads} Leads</span>
          </div>

          <p>Manage, track and organize your sales leads.</p>
        </div>

        <Link href="/lead/add" className={classes.addLeadButton}>
          <Add />
          <span>Add New Lead</span>
        </Link>
      </div>

      {/* FILTER SECTION */}
      <div className={classes.filterSection}>
        <div className={classes.filterHeader}>
          <div>
            <h3>All Leads</h3>
            <p>Filter and find leads in your CRM.</p>
          </div>

          <button
            className={classes.resetButton}
            onClick={handleResetFilters}
            disabled={!hasActiveFilters}
            type="button"
          >
            <Refresh />
            Reset Filters
          </button>
        </div>

        <div className={classes.filtersContainer}>
          {/* DATE FILTER */}
          <div className={classes.dateFilterWrapper}>
            <button
              className={`${classes.filterControl} ${classes.dateButton}`}
              onClick={() => setShowDatePicker((prev) => !prev)}
              type="button"
            >
              <CalendarMonth />

              <span>
                <small>Date Range</small>
                <strong>
                  {getDate(appliedDateRange[0].startDate)} -{" "}
                  {getDate(appliedDateRange[0].endDate)}
                </strong>
              </span>
            </button>

            {showDatePicker && (
              <div className={classes.datePicker}>
                <div className={classes.datePickerHeader}>
                  <h4>Select Date Range</h4>

                  <button
                    type="button"
                    onClick={() => {
                      setDateRange(appliedDateRange);
                      setShowDatePicker(false);
                    }}
                  >
                    <Close />
                  </button>
                </div>

                <DateRange
                  ranges={dateRange}
                  onChange={(ranges) => setDateRange([ranges.selection])}
                  minDate={new Date(2024, 0, 1)}
                  maxDate={new Date()}
                  color="#164f63"
                  moveRangeOnFirstSelection={false}
                  rangeColors={["#164f63"]}
                />

                <div className={classes.datePickerActions}>
                  <button
                    type="button"
                    onClick={() => {
                      setDateRange(initialDateRange);
                    }}
                  >
                    Reset
                  </button>

                  <button type="button" onClick={handleApplyDateRange}>
                    Apply Date Range
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* STATUS FILTER */}
          <div className={classes.selectWrapper}>
            <label>Status</label>

            <select
              className={classes.filterControl}
              value={statusFilter}
              onChange={(e) => {
                setPage(1);
                setStatusFilter(e.target.value);
              }}
            >
              <option value="">All Statuses</option>

              {statusOptions.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* ACTIVE FILTER TAGS */}
        {(selectedStatus || assignedToFilter) && (
          <div className={classes.activeFilters}>
            <span>Active filters:</span>

            {selectedStatus && (
              <span className={classes.filterTag}>
                {selectedStatus.label}
                <button
                  type="button"
                  onClick={() => {
                    setStatusFilter("");
                    setPage(1);
                  }}
                >
                  <Close />
                </button>
              </span>
            )}

            {assignedToFilter && (
              <span className={classes.filterTag}>
                {employees.find((emp) => emp._id === assignedToFilter)?.name ||
                  "Employee"}
                <button
                  type="button"
                  onClick={() => {
                    setAssignedToFilter("");
                    setPage(1);
                  }}
                >
                  <Close />
                </button>
              </span>
            )}
          </div>
        )}
      </div>

      {/* TABLE */}
      <div className={classes.tableSection}>
        <div className={classes.tableHeader}>
          <div>
            <h3>Lead Records ({totalLeads.toLocaleString("en-IN")})</h3>
            <p>
              Showing {leadData.length} of {totalLeads} matching leads
            </p>
          </div>
        </div>

        {loading ? (
          <CustomSkeleton height={300} />
        ) : (
          <>
            {leadData.length > 0 ? (
              <PaginatedTable
                data={leadData}
                handleDelete={handleDelete}
                handleAssignSelf={handleAssignSelf}
              />
            ) : (
              <div className={classes.emptyState}>
                <GroupsOutlined />
                <h3>No leads found</h3>
                <p>
                  Try changing your filters or add a new lead to get started.
                </p>

                <Link href="/lead/add" className={classes.emptyButton}>
                  <Add />
                  Add New Lead
                </Link>
              </div>
            )}

            {/* PAGINATION */}
            {leadData.length > 0 && (
              <div className={classes.paginationWrapper}>
                <div className={classes.rowsPerPage}>
                  <span>Rows per page</span>

                  <select
                    value={limit}
                    onChange={(e) => {
                      setPage(1);
                      setLimit(Number(e.target.value));
                    }}
                  >
                    {[25, 50, 75, 100].map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={classes.pagination}>
                  <span>
                    Page <strong>{page}</strong> of{" "}
                    <strong>{totalPages}</strong>
                  </span>

                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((prev) => prev - 1)}
                  >
                    Previous
                  </button>

                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage((prev) => prev + 1)}
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default LeadContainer;
