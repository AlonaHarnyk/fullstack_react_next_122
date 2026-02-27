import axios from "axios";

export const nextServer = axios.create({
  baseURL: "http://localhost:3001/api",
  withCredentials: true,
});

export interface RegisterRequest {
  email: string;
  password: string;
  userName: string;
}

export interface User {
  id: string;
  email: string;
  userName?: string;
  photoUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface CheckSessionRequest {
  success: boolean;
}
