import axiosInstance from "../../../shared/api/axios";
import type { AdminPaymentsResponse } from "../types/admin.types";

export const adminPaymentsApi = {
    getPayments: async (
        page: number,
        limit: number
    ): Promise<AdminPaymentsResponse> => {
        const res = await axiosInstance.get<AdminPaymentsResponse>("/admin/payments", {
            params: { page, limit },
        });
        return res.data;
    },

    deletePayment: async (paymentId: number) => {
        const res = await axiosInstance.delete(`/admin/payments/${paymentId}`);
        return res.data;
    },
};
