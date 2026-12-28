import { addToastError } from "@/lib/addToastError";
import { createEstablishment, deleteEstablishment, getEstablishmentById, getEstablishments, getEstablishmentsInfo, updateEstablishment, type EstablishmentRequest } from "@/services/establishments";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

export function useEstablishmentsInfo() {
    return useQuery({
        queryKey: ["establishmentsInfo"],
        queryFn: getEstablishmentsInfo,
        retry: false,
    });
}

export function useEstablishments() {
    return useQuery({
        queryKey: ["establishments"],
        queryFn: getEstablishments,
        retry: false,
    });
}

export function useEstablishmentById(id: number) {
    return useQuery({
        queryKey: ["establishmentById", id],
        queryFn: () => getEstablishmentById(id),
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
            addToastError(error)
        },
    })
}

export function useUpdateEstablishment() {
    const navigate = useNavigate()

    return useMutation({
        mutationFn: ({ id, body }: {id: number, body: EstablishmentRequest}) => updateEstablishment(id, body),
        onSuccess: () => {
            navigate("/estabelecimentos", { replace: true })
        },
        onError: (error) => {
            addToastError(error)
        },
    })
}

export function useDeleteEstablishment() {
    const navigate = useNavigate()
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: deleteEstablishment,
        onSuccess: () => {
            queryClient.removeQueries({ queryKey: ["establishmentsInfo"] })
            navigate("/estabelecimentos", { replace: true })
        },
        onError: (error) => {
            addToastError(error)
        },
    })
}