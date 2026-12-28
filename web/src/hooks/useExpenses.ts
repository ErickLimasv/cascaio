import { useQuery } from "@tanstack/react-query";
import { getExpenses } from "@/services/expenses";

export function useExpenses() {
  return useQuery({
    queryKey: ["expenses"],
    queryFn: getExpenses,
    retry: false,
  });
}