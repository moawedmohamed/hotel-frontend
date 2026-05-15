import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminUsersApi } from "../api/adminUsersApi";

export const useDeleteUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (userId: number) => adminUsersApi.deleteUser(userId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
        },
    });
};
