import { useQuery } from "@tanstack/react-query"
import { RoomApi } from "../api/roomApi"

export const GetRoomById = (id: number) => {
    return useQuery({
        queryKey: ['rooms', id],
        queryFn: () => RoomApi.getRoomById(id)

    })
}