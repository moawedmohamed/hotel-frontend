import type { Room } from "../entities/rooms/room.type";

export type RoomDetails = Room & {
  amenities?: string[];
};
