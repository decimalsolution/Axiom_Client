// utils/axios.ts
import axios from 'axios';
// import { backendUrl } from '@/app/constants/constants';

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,      // e.g. "https://api.example.com"
  headers: {
    'Content-Type': 'application/json',
  },
  // you can also add interceptors here for auth, logging, etc.
});

export default axiosInstance;
