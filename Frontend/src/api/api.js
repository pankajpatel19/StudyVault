import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:1916/api",
});

export default API;
