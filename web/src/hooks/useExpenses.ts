import { useQuery } from "@tanstack/react-query";
import { getExpenses, getExpensesTypes } from "@/services/expenses";

export function useExpenses() {
  return useQuery({
    queryKey: ["expenses"],
    queryFn: getExpenses,
    retry: false,
  });
}

export function useExpensesTypes() {
  return useQuery({
    queryKey: ["expensesTypes"],
    queryFn: getExpensesTypes,
    retry: false,
  });
}