import api from "./client";
import { User } from "../types";

export const login = async (email: string, password: string) => {
  const { data } = await api.post("/auth/login", { email, password });
  return data.data as { user: User; token: string };
};

export const fetchUsers = async () => {
  const { data } = await api.get("/auth/users");
  return data.data.users as User[];
};

export const createUser = async (payload: {
  name: string;
  email: string;
  password: string;
  role: "admin" | "teacher";
}) => {
  const { data } = await api.post("/auth/users", payload);
  return data.data.user as User;
};

export const deleteUser = async (id: string) => {
  await api.delete(`/auth/users/${id}`);
};

export const getMe = async () => {
  const { data } = await api.get("/auth/me");
  return data.data.user as User;
};
