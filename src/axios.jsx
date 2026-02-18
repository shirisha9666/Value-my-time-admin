import axios from "axios";

const baseURL = "https://buymytime-api.onrender.com/api";
const token = localStorage.getItem("token");

const axiosInstance = axios.create({
  baseURL: baseURL,
  headers: {
    "Content-Type": "application/json",
    Authorization: token ? `Bearer ${token}` : "",
  },
});

export default axiosInstance;
