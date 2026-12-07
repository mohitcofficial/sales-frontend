import axios from "axios";
import { DASHBOARD_URLs } from "../http.services";

export default {
  getDashboardSummary: async function (startDate, endDate, employeeId) {
    const { data } = await axios.get(
      `${DASHBOARD_URLs.getDashboardSummary}?startDate=${startDate}&endDate=${endDate}&employeeId=${employeeId}`,
      {
        withCredentials: true,
      },
    );
    return data;
  },
  getLeadFunnel: async function (assignedTo, startDate, endDate) {
    const { data } = await axios.get(
      `${DASHBOARD_URLs.getLeadFunnel}?startDate=${startDate}&endDate=${endDate}&assignedTo=${assignedTo}`,
      {
        withCredentials: true,
      },
    );
    return data;
  },
  getMonthlyRevenue: async function (year, assignedTo) {
    const { data } = await axios.get(
      `${DASHBOARD_URLs.getMonthlyRevenue}?year=${year}&assignedTo=${assignedTo}`,
      {
        withCredentials: true,
      },
    );
    return data;
  },
  getSalesOverview: async function (assignedTo) {
    const { data } = await axios.get(
      `${DASHBOARD_URLs.getSalesOverview}?assignedTo=${assignedTo}`,
      {
        withCredentials: true,
      },
    );
    return data;
  },
};
