import { useQuery } from "@tanstack/react-query";
import { adminUsersApi } from "../api/adminUsersApi";
import type { User } from "../../../entities/user/user.types";

export const useAdminUsers = () => {
    return useQuery<User[]>({
        queryKey: ["admin", "users"],
        queryFn: adminUsersApi.getUsers,
        staleTime: 1000 * 60,
    });
};
