import axiosInstance from "../../../shared/api/axios";
import type { Guest } from "../../guest/types/guest.types";

export const adminGuestsApi = {
  getGuests: async (): Promise<Guest[]> => {
    const res = await axiosInstance.get<Guest[]>("/guests");
    return res.data;
  },

  deleteGuest: async (guestId: number) => {
    const res = await axiosInstance.delete(`/admin/guests/${guestId}`);
    return res.data;
  },
};
