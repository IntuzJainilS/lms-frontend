import axios from "axios";

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_backend_base_url,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;
