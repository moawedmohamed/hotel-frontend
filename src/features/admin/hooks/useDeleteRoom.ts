import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminRoomsApi } from "../api/adminRoomsApi";

export const useDeleteRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (roomId: number) => adminRoomsApi.deleteRoom(roomId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "rooms"] });
    },
  });
};
