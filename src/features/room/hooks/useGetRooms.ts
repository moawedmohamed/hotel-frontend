import { useQuery } from "@tanstack/react-query";
import { RoomApi } from "../api/roomApi";
export const useGetRooms = () => {
    return useQuery({
        queryKey: ['rooms'],
        queryFn: RoomApi.getRooms,
    })
}