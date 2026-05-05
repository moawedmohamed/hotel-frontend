import type { Room } from "../entities/rooms/room.type";
import type { PaginationMeta } from "../interfaces";
import type { RoomDetails } from "./room-details.type";

export  type RoomGroup = { type: string; count: number; rooms: Room[] };
export  type RoomLike = Room & { id?: number; roomId?: number; isAvailable?: boolean };
export type { RoomDetails };

export type RoomsApiResponse = {
  data: RoomGroup[];
  meta: PaginationMeta;
};