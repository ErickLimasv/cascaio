import { useQuery } from "@tanstack/react-query";
import { getUser } from "@/services/auth";

export function useUser() {
  return useQuery({
    queryKey: ["user"],
    queryFn: getUser,
    retry: false,
  });
}