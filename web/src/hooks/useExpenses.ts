import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createExpense, deleteExpense, getExpenses, getExpensesTypes, updateExpense, type UpdateExpenseRequest } from "@/services/expenses";
import { addToastError } from "@/lib/addToastError";

export function useCreateExpense() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createExpense,
    onSuccess: () => Promise.all([
      queryClient.invalidateQueries({ queryKey: ["expenses"] }),
      queryClient.invalidateQueries({ queryKey: ["establishmentsInfo"] }),
    ]),
    onError: addToastError,
  });
}

export function useUpdateExpense() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, body }: { id: number, body: UpdateExpenseRequest }) => updateExpense(id, body),
    onSuccess: () => Promise.all([
      queryClient.invalidateQueries({ queryKey: ["expenses"] }),
      queryClient.invalidateQueries({ queryKey: ["establishmentsInfo"] }),
    ]),
    onError: addToastError,
  });
}

export function useDeleteExpense() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteExpense,
    onSuccess: () => Promise.all([
      queryClient.invalidateQueries({ queryKey: ["expenses"] }),
      queryClient.invalidateQueries({ queryKey: ["establishmentsInfo"] }),
    ]),
    onError: addToastError,
  });
}

export function useExpenses() {
  return useQuery({
    queryKey: ["expenses"],
    queryFn: getExpenses,
    retry: false,
  });
}

export function useExpensesTypes(enabled = true) {
  return useQuery({
    queryKey: ["expensesTypes"],
    queryFn: getExpensesTypes,
    enabled,
    retry: false,
  });
}
