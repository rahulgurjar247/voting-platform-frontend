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

export const getPolls = async () => {
  const response = await API.get("/polls");
  return response.data;
};

export const getPollById = async (id) => {
  const response = await API.get(`/polls/${id}`);
  return response.data;
};

export const createPoll = async (pollData) => {
  const response = await API.post("/polls", pollData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
  return response.data;
};

export const castVote = async (id, candidateName) => {
  const response = await API.post(`/polls/${id}/vote`, { candidateName });
  return response.data;
};

export const deletePoll = async (id) => {
  const response = await API.delete(`/polls/${id}`);
  return response.data;
};

export const updatePoll = async (id, pollData) => {
  const response = await API.put(`/polls/${id}`, pollData);
  return response.data;
};

