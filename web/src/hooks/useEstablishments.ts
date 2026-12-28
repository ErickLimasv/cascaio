import { getEstablishments } from "@/services/establishments";
import { useQuery } from "@tanstack/react-query";

export function useEstablishment() {
    return useQuery({
        queryKey: ["establishments"],
        queryFn: getEstablishments,
        retry: false,
      });
}