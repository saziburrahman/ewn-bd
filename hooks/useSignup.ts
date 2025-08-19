import api from "@/lib/axios";
import { useMutation } from "@tanstack/react-query";

export function useSignup() {
  return useMutation({
    mutationFn: async (data: SignupData) => {
      const response = await api.post("/auth/signup", data);
      return response.data;
    },
  });
}

export function useBusinessSignup() {
  return useMutation({
    mutationFn: async (data: BusinessSignupData) => {
      const formData = new FormData();

      Object.entries(data).forEach(([key, value]) => {
        if (value !== null) {
          formData.append(key, value as Blob | string);
        }
      });

      const response = await api.post("/auth/business-signup", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      return response.data;
    },
  });
}
