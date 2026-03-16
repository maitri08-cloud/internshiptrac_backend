import axios from "axios";

const API = axios.create({
  baseURL: "https://interntrac.onrender.com/api",
});

export default API;