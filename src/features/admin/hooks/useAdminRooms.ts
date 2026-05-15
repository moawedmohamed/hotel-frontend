import { useQuery } from "@tanstack/react-query";
import { RoomApi } from "../../room/api/roomApi";
import type { RoomFilters } from "../../../interfaces";
import type { Room } from "../../../entities/rooms/room.type";

interface AdminRoomsResult {
  rooms: Room[];
  total: number;
  totalPages: number;
  currentPage: number;
}

export const useAdminRooms = (
  page: number,
  limit: number,
  filters: RoomFilters
) => {
  return useQuery<AdminRoomsResult>({
    queryKey: [
      "admin",
      "rooms",
      page,
      limit,
      filters.minPrice,
      filters.maxPrice,
      filters.checkIn,
      filters.checkOut,
      filters.categories,
      filters.amenities,
    ],
    queryFn: async () => {
      const response = await RoomApi.getRooms(page, limit, filters);
      const rooms = response.data.flatMap((group) => group.rooms);
      return {
        rooms,
        total: response.meta.totalItem,
        totalPages: response.meta.totalPages,
        currentPage: response.meta.currentPage,
      };
    },
    placeholderData: (prev) => prev,
  });
};
