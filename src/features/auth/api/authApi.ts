// features/auth/api/authApi.ts
import { apiClient } from "@/services/http/apiClient";

export const loginApi = async (data: {
  email: string;
  password: string;
}) => {
  const response = await apiClient.post("/auth/login", data);
  return response.data;
};