import axios from "axios";
import { USER_URLs } from "../http.services";

export default {
  updateUser: async function (id, body) {
    const { data } = await axios.put(`${USER_URLs.updateUser}/${id}`, body, {
      withCredentials: true,
    });
    return data;
  },
  login: async function (body) {
    const { data } = await axios.post(`${USER_URLs.login}`, body, {
      withCredentials: true,
    });
    return data;
  },
  logout: async function () {
    const { data } = await axios.get(`${USER_URLs.logout}`, {
      withCredentials: true,
    });
    return data;
  },
  getMyProfile: async function (token) {
    const { data } = await axios.get(`${USER_URLs.getMyProfile}`, {
      withCredentials: true,
    });
    return data;
  },
  loadUser: async function () {
    const { data } = await axios.get(`${USER_URLs.loadUser}`, {
      withCredentials: true,
    });
    return data;
  },
};
