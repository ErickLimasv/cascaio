import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateSalary } from "@/services/auth";
import { addToastError } from "@/lib/addToastError";

export function useUpdateSalary() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateSalary,
        onSuccess: user => {
            queryClient.setQueryData(["user"], user);
        },
        onError: addToastError,
    });
}
