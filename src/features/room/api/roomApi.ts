import type { Room } from "../../../entities/rooms/room.type"
import axiosInstance from "../../../shared/api/axios"

export const RoomApi = {

    getRooms: async (): Promise<Room[]> => {
        const res = await axiosInstance.get<Room[]>('/rooms')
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
