import { useQuery } from "@tanstack/react-query";
import { RoomApi } from "../api/roomApi";
import type { RoomsApiResponse } from "../../../types";
export const useGetRooms = (page: number, limit: number) => {
    return useQuery<RoomsApiResponse>({
        queryKey: ['rooms', page, limit],
        queryFn: () => RoomApi.getRooms(page, limit),
        placeholderData: (prev) => prev

    })
}