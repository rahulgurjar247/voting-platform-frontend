import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

// Add token to requests if available
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export const registerUser = async (userData) => {
  const response = await API.post("/auth/register", userData);
  return response.data;
};

export const loginUser = async (userData) => {
  const response = await API.post("/auth/login", userData);
  return response.data;
};

export const getVoters = async () => {
  const response = await API.get("/auth/voters");
  return response.data;
};

export const deleteVoter = async (id) => {
  const response = await API.delete(`/auth/voters/${id}`);
  return response.data;
};

export const changePassword = async (passwordData) => {
  const response = await API.put("/auth/update-password", passwordData);
  return response.data;
};