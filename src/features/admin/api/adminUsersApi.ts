import axiosInstance from "../../../shared/api/axios";
import type { User } from "../../../entities/user/user.types";

export const adminUsersApi = {
    getUsers: async (): Promise<User[]> => {
        const res = await axiosInstance.get<User[]>("/users/admin");
        return res.data;
    },

    deleteUser: async (userId: number) => {
        const res = await axiosInstance.delete(`/users/admin/${userId}`);
        return res.data;
    },
};
