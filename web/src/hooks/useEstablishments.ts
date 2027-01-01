import { addToastError } from "@/lib/addToastError";
import { createEstablishment, deleteEstablishment, getEstablishmentById, getEstablishments, getEstablishmentsInfo, updateEstablishment, type EstablishmentRequest } from "@/services/establishments";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useEstablishmentsInfo(from: string, to: string, enabled: boolean) {
    return useQuery({
        queryKey: ["establishmentsInfo", from, to],
        queryFn: () => getEstablishmentsInfo(from, to),
        enabled,
        placeholderData: keepPreviousData,
        retry: false,
    });
}

export function useEstablishments(enabled = true) {
    return useQuery({
        queryKey: ["establishments"],
        queryFn: getEstablishments,
        enabled,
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


function useRefreshEstablishments() {
    const queryClient = useQueryClient();

    return () => Promise.all([
        queryClient.invalidateQueries({ queryKey: ["establishments"] }),
        queryClient.invalidateQueries({ queryKey: ["establishmentsInfo"] }),
        queryClient.invalidateQueries({ queryKey: ["establishmentById"] }),
        queryClient.invalidateQueries({ queryKey: ["incomes"] }),
        queryClient.invalidateQueries({ queryKey: ["expenses"] }),
    ]);
}

export function useCreateEstablishment() {
    const refreshEstablishments = useRefreshEstablishments();

    return useMutation({
        mutationFn: createEstablishment,
        onSuccess: refreshEstablishments,
        onError: addToastError,
    });
}

export function useUpdateEstablishment() {
    const refreshEstablishments = useRefreshEstablishments();

    return useMutation({
        mutationFn: ({ id, body }: { id: number, body: EstablishmentRequest }) => updateEstablishment(id, body),
        onSuccess: refreshEstablishments,
        onError: addToastError,
    });
}

export function useDeleteEstablishment() {
    const refreshEstablishments = useRefreshEstablishments();

    return useMutation({
        mutationFn: deleteEstablishment,
        onSuccess: refreshEstablishments,
        onError: addToastError,
    });
}
