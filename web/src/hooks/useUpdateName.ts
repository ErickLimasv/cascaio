import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateName } from "@/services/auth";
import { addToastError } from "@/lib/addToastError";

export function useUpdateName() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateName,
        onSuccess: user => {
            queryClient.setQueryData(["user"], user);
        },
        onError: addToastError,
    });
}
