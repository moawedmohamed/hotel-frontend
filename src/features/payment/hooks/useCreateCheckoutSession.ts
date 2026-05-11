import { useMutation } from "@tanstack/react-query"
import { paymentApi } from "../api/paymentApi"

export const useCreateCheckoutSession = () => {
    return useMutation({
        mutationFn: (reservationId: number) => {
            return paymentApi.CreateCheckoutSession(reservationId)
        }
    })
}