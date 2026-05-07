import type { Room } from "../../../entities/rooms/room.type"
import type { RoomFilters } from "../../../interfaces"
import axiosInstance from "../../../shared/api/axios"
import type { RoomsApiResponse } from "../../../types"

export const RoomApi = {

    getRooms: async (page: number, limit: number, filters?: RoomFilters): Promise<RoomsApiResponse> => {
        const res = await axiosInstance.get<RoomsApiResponse>('/rooms', {
            params: {
                page,
                limit,
                minPrice: filters?.minPrice,
                maxPrice: filters?.maxPrice,
                checkIn: filters?.checkIn,
                checkOut: filters?.checkOut,
                categories: filters?.categories,
                amenities: filters?.amenities,
            },
            paramsSerializer: {
                indexes: null
            }
        })
        return res.data
    },
    getRoomById: async (id: number): Promise<Room> => {
        const res = await axiosInstance.get<Room>(`/rooms/${id}`)
        return res.data
    },
    createRoom: async (data: Room) => {
        const res = await axiosInstance.post<Room>('/rooms', data)
        return res.data
    },
    updateRoom: async (id: string, data: Partial<Room>) => {
        const res = await axiosInstance.patch<Room>(`/rooms/${id}`, data)
        return res.data
    },
    deleteRoom: async (id: string, hotelId: string): Promise<Room> => {
        const res = await axiosInstance.delete<Room>(`/rooms/${id}?hotelId=${hotelId}`)
        return res.data
    },
}
