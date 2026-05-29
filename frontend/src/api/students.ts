import api from "./client";
import { Student, Stats, Pagination, StudentFormData } from "../types";

export const fetchStats = async () => {
  const { data } = await api.get("/students/stats");
  return data.data as Stats;
};

export const fetchStudents = async (params: {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  department?: string;
}) => {
  const { data } = await api.get("/students", { params });
  return data.data as { students: Student[]; pagination: Pagination };
};

export const fetchStudent = async (id: string) => {
  const { data } = await api.get(`/students/${id}`);
  return data.data.student as Student;
};

export const createStudent = async (payload: StudentFormData) => {
  const { data } = await api.post("/students", payload);
  return data.data.student as Student;
};

export const updateStudent = async (id: string, payload: StudentFormData) => {
  const { data } = await api.put(`/students/${id}`, payload);
  return data.data.student as Student;
};

export const deleteStudent = async (id: string) => {
  await api.delete(`/students/${id}`);
};
