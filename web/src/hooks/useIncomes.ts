import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addToastError } from "@/lib/addToastError";
import { createIncome, updateIncome, deleteIncome, getIncomes, type IncomeRequest } from "@/services/incomes";

export function useIncomes() {
  return useQuery({
    queryKey: ["incomes"],
    queryFn: getIncomes,
    retry: false,
  });
}
function useRefreshIncomes() {
    const queryClient = useQueryClient();

    return () => Promise.all([
        queryClient.invalidateQueries({ queryKey: ["incomes"] }),
        queryClient.invalidateQueries({ queryKey: ["establishmentsInfo"] }),
    ]);
}

export function useCreateIncome() {
    const refreshIncomes = useRefreshIncomes();

    return useMutation({
        mutationFn: createIncome,
        onSuccess: refreshIncomes,
        onError: addToastError,
    });
}

export function useUpdateIncome() {
    const refreshIncomes = useRefreshIncomes();

    return useMutation({
        mutationFn: ({ id, body }: { id: number, body: IncomeRequest }) => updateIncome(id, body),
        onSuccess: refreshIncomes,
        onError: addToastError,
    });
}

export function useDeleteIncome() {
    const refreshIncomes = useRefreshIncomes();

    return useMutation({
        mutationFn: deleteIncome,
        onSuccess: refreshIncomes,
        onError: addToastError,
    });
}
