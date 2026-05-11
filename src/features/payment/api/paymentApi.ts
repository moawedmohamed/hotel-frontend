import axiosInstance from "../../../shared/api/axios"

export const paymentApi = {
    CreateCheckoutSession: async (reservationId: number) => {
        const res = await axiosInstance.post('/payments/checkout-session', { reservationId });
        return res.data;
    },
    getPaymentStatus: async (sessionId: string) => {
        const res = await axiosInstance.get(`/payments/status?sessionId=${sessionId}`
        );
        return res.data;
    },

}