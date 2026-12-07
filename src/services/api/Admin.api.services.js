import axios from "axios";
import { ADMIN_URLs } from "../http.services";

export default {
  createAdmin: async function (body) {
    const { data } = await axios.post(`${ADMIN_URLs.createAdmin}`, body, {
      withCredentials: true,
    });
    return data;
  },
  createUser: async function (body) {
    const { data } = await axios.post(`${ADMIN_URLs.createUser}`, body, {
      withCredentials: true,
    });
    return data;
  },
  updateUser: async function (id, body) {
    const { data } = await axios.put(`${ADMIN_URLs.updateUser}/${id}`, body, {
      withCredentials: true,
    });
    return data;
  },
  login: async function (body) {
    const { data } = await axios.post(`${ADMIN_URLs.login}`, body, {
      withCredentials: true,
    });
    return data;
  },
  logout: async function () {
    const { data } = await axios.get(`${ADMIN_URLs.logout}`, {
      withCredentials: true,
    });
    return data;
  },
  getSalesEmployees: async function () {
    const { data } = await axios.get(`${ADMIN_URLs.getSalesEmployees}`, {
      withCredentials: true,
    });
    return data;
  },
  getMyProfile: async function (token) {
    const { data } = await axios.get(`${ADMIN_URLs.getMyProfile}`, {
      withCredentials: true,
    });
    return data;
  },
  getAllUsers: async function () {
    const { data } = await axios.get(`${ADMIN_URLs.getAllUser}`, {
      withCredentials: true,
    });
    return data;
  },
  loadUser: async function () {
    const { data } = await axios.get(`${ADMIN_URLs.loadUser}`, {
      withCredentials: true,
    });
    return data;
  },
  deleteUser: async function (id) {
    const { data } = await axios.delete(`${ADMIN_URLs.deleteUser}/${id}`, {
      withCredentials: true,
    });
    return data;
  },
};
