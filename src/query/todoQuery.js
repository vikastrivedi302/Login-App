import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";

// GET TODOS
export const useTodos = (userId) =>
  useQuery({
    queryKey: ["todos", userId],
    queryFn: async () => (await api.get(`/todos?userId=${userId}`)).data,
    enabled: !!userId,
  });

// ADD TODO
export const useAddTodo = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (todo) => (await api.post("/todos", todo)).data,
    onSuccess: (_, todo) => qc.invalidateQueries(["todos", todo.userId]),
  });
};

// DELETE TODO
export const useDeleteTodo = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id }) => {
      return await api.delete(`/todos/${id}`);
    },
    onSuccess: (_, { userId }) => {
      qc.invalidateQueries(["todos", userId]);
    },
  });
};

// UPDATE TODO
export const useUpdateTodo = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, updatedTodo }) => {
      return (await api.put(`/todos/${id}`, updatedTodo)).data;
    },
    onSuccess: (_, { updatedTodo }) =>
      qc.invalidateQueries(["todos", updatedTodo.userId]),
  });
};
