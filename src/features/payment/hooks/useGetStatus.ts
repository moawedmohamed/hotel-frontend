import { useQuery } from "@tanstack/react-query"
import { paymentApi } from "../api/paymentApi"

export const useGetStatus = (sessionId: string) => {
    return useQuery({
        queryKey: ['status', sessionId],
        queryFn: () => paymentApi.getPaymentStatus(sessionId),
        enabled: !!sessionId,
    })
}