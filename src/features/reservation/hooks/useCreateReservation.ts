import { useMutation } from "@tanstack/react-query"
import type { reservationData } from "../../../interfaces"
import { reservationApi } from "../api/reservationApi"

export const useCreateReservation = () => {
   return useMutation({
        mutationFn: (data: reservationData) => reservationApi.createReservation(data)
    })

}