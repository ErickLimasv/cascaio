import { useQuery } from "@tanstack/react-query";
import { getIncomes } from "@/services/incomes";

export function useIncomes() {
  return useQuery({
    queryKey: ["incomes"],
    queryFn: getIncomes,
    retry: false,
  });
}