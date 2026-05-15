import axiosInstance from "../../../shared/api/axios";
import type { Room } from "../../../entities/rooms/room.type";

export const adminRoomsApi = {
  updateRoom: async (roomId: number, data: Partial<Room>) => {
    const res = await axiosInstance.patch<Room>(`/admin/rooms/${roomId}`, data);
    return res.data;
  },

  toggleAvailability: async (roomId: number) => {
    const res = await axiosInstance.patch<Room>(
      `/admin/rooms/${roomId}/toggle-availability`
    );
    return res.data;
  },
};
