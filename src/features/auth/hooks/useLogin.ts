// features/auth/hooks/useLogin.ts
import { useMutation } from "@tanstack/react-query";
import { loginApi } from "../api/authApi";

export const useLogin = () => {
  return useMutation({
    mutationFn: loginApi,
    onSuccess: (data) => {
      console.log("Login success", data);
      // store token, redirect later
    },
    onError: (error) => {
      console.error("Login failed", error);
    },
  });
};