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
