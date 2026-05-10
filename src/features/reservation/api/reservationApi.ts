import type { reservationData } from "../../../interfaces";
import axiosInstance from "../../../shared/api/axios";

export const reservationApi = {
    createReservation: async (data: reservationData) => {
        const res = await axiosInstance.post("/reservations", data)
        return res.data
    }
}