import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminPaymentsApi } from "../api/adminPaymentsApi";

export const useDeletePayment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (paymentId: number) => adminPaymentsApi.deletePayment(paymentId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin", "payments"] });
        },
    });
};
