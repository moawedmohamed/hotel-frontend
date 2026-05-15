import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminRoomsApi } from "../api/adminRoomsApi";

export const useToggleRoomAvailability = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (roomId: number) => adminRoomsApi.toggleAvailability(roomId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "rooms"] });
    },
  });
};
