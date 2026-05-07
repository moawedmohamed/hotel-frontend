import { useQuery } from "@tanstack/react-query";
import { RoomApi } from "../api/roomApi";
import type { RoomsApiResponse } from "../../../types";
import type { RoomFilters } from "../../../interfaces";
export const useGetRooms = (
    page: number,
    limit: number,
    filters: RoomFilters

) => {
    return useQuery<RoomsApiResponse>({
        queryKey: ['rooms', page, limit,
            filters.minPrice,
            filters.maxPrice,
            filters.checkIn,
            filters.checkOut,
            filters.categories,
            filters.amenities,],
        queryFn: () => RoomApi.getRooms(page, limit, filters),
        placeholderData: (prev) => prev

    })
}