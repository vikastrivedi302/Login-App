import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"; 
import { api } from "./api";

export const useUsers = () =>
  useQuery({
    queryKey: ["users"],
    queryFn: async () => (await api.get("/users")).data
  });

export const useRegisterUser = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (user) => {
      return (await api.post("/users", user)).data;
    },
    onSuccess: () => {
      qc.invalidateQueries(["users"]);
    }
  });
};
