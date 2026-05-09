import axiosInstance from "../../../shared/api/axios";
import type { CreateGuestPayload, Guest } from "../types/guest.types";

export const guestApi = {
    createGuest: async (data: CreateGuestPayload): Promise<Guest> => {
        const response = await axiosInstance.post<Guest>("/guests", data);
        console.log(response.data)
        return response.data;
    },
};
