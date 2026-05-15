import { useMutation, useQueryClient } from "@tanstack/react-query";
import { RoomApi } from "../../room/api/roomApi";
import type { Room } from "../../../entities/rooms/room.type";

export type CreateRoomPayload = Omit<Room, "id">;

export const useCreateRoom = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: CreateRoomPayload) => RoomApi.createRoom(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin", "rooms"] });
            queryClient.invalidateQueries({ queryKey: ["rooms"] });
        },
    });
};
