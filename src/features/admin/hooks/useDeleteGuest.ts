import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminGuestsApi } from "../api/adminGuestsApi";

export const useDeleteGuest = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (guestId: number) => adminGuestsApi.deleteGuest(guestId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin", "guests"] });
        },
    });
};
