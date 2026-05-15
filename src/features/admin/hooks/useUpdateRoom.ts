import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminRoomsApi } from "../api/adminRoomsApi";
import type { Room } from "../../../entities/rooms/room.type";

interface UpdateRoomPayload {
  roomId: number;
  data: Partial<Room>;
}

export const useUpdateRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ roomId, data }: UpdateRoomPayload) =>
      adminRoomsApi.updateRoom(roomId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "rooms"] });
    },
  });
};
