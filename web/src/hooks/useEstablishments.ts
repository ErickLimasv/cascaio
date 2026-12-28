import { createEstablishment, deleteEstablishment, getEstablishments } from "@/services/establishments";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

export function useEstablishment() {
    return useQuery({
        queryKey: ["establishments"],
        queryFn: getEstablishments,
        retry: false,
    });
}

export function useCreateEstablishment() {
    const navigate = useNavigate()

    return useMutation({
        mutationFn: createEstablishment,
        onSuccess: () => {
            navigate("/estabelecimentos", { replace: true })
        },
        onError: (error) => {
            console.log(error)
        },
    })
}

export function useDeleteEstablishment() {
    const navigate = useNavigate()
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: deleteEstablishment,
        onSuccess: () => {
            queryClient.removeQueries({ queryKey: ["establishments"] })
            navigate("/estabelecimentos", { replace: true })
        },
        onError: (error) => {
            console.log(error)
        },
    })
}