import { useMemo, useState } from "react";
import { BedDouble, Edit3, RefreshCw } from "lucide-react";
import AdminLayout from "../components/AdminLayout";
import { SectionHeader } from "../../../features/admin/components/SectionHeader";
import { Pagination } from "../../../features/admin/components/Pagination";
import { useAdminRooms } from "../../../features/admin/hooks/useAdminRooms";
import { useCreateRoom } from "../../../features/admin/hooks/useCreateRoom";
import { useUpdateRoom } from "../../../features/admin/hooks/useUpdateRoom";
import { useToggleRoomAvailability } from "../../../features/admin/hooks/useToggleRoomAvailability";
import { formatCurrency } from "../../../features/dashboard/utils/formatters";
import type { Room } from "../../../entities/rooms/room.type";
import type { RoomFilters } from "../../../interfaces";

const emptyFilters: RoomFilters = {};

export const AdminRoomsPage = () => {
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [formState, setFormState] = useState<Partial<Room>>({});
  const [createState, setCreateState] = useState<Partial<Room>>({
    type: "single",
    isAvailable: true,
    images: [],
  });

  const { data, isLoading, isError } = useAdminRooms(page, limit, emptyFilters);
  const { mutateAsync: createRoom, isPending: isCreating } = useCreateRoom();
  const { mutateAsync: updateRoom, isPending: isSaving } = useUpdateRoom();
  const { mutateAsync: toggleAvailability, isPending: isToggling } =
    useToggleRoomAvailability();

  const rooms = data?.rooms ?? [];
  const totalPages = data?.totalPages ?? 1;

  const handleSelectRoom = (room: Room) => {
    setSelectedRoom(room);
    setFormState({
      title: room.title,
      price: Number(room.price),
      capacity: room.capacity,
      roomNumber: room.roomNumber,
      isAvailable: room.isAvailable,
      type: room.type,
    });
  };

  const handleInputChange = (
    field: keyof Room,
    value: string | number | boolean,
  ) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const handleCreateChange = (
    field: keyof Room,
    value: string | number | boolean | string[],
  ) => {
    setCreateState((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    if (!selectedRoom) return;
    await updateRoom({ roomId: selectedRoom.id, data: formState });
  };
  console.log(formState.price, typeof formState.price);
  const handleToggleAvailability = async (roomId: number) => {
    await toggleAvailability(roomId);
  };

  const handleCreateRoom = async () => {
    const payload = {
      title: createState.title ?? "",
      description: createState.description ?? "",
      price: Number(createState.price ?? 0),
      capacity: Number(createState.capacity ?? 0),
      roomNumber: Number(createState.roomNumber ?? 0),
      hotelId: Number(createState.hotelId ?? 0),
      type: String(createState.type ?? "single"),
      isAvailable: Boolean(createState.isAvailable),
      images: Array.isArray(createState.images) ? createState.images : [],
    };

    if (
      !payload.title ||
      !payload.price ||
      !payload.capacity ||
      !payload.roomNumber ||
      !payload.hotelId ||
      !payload.type
    ) {
      window.alert("Please fill required fields before creating the room.");
      return;
    }

    await createRoom(payload);
    setCreateState({ type: "single", isAvailable: true, images: [] });
    setPage(1);
  };

  const availabilityBadge = (room: Room) => (
    <span
      className={`rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${
        room.isAvailable
          ? "bg-[#e1f1e4] text-[#2b6b3c] border-[#cbe4d0]"
          : "bg-[#f7d7d7] text-[#8b3d3d] border-[#efc1c1]"
      }`}
    >
      {room.isAvailable ? "Available" : "Occupied"}
    </span>
  );

  const totalRoomsLabel = useMemo(
    () => `${data?.total ?? rooms.length} rooms managed`,
    [data?.total, rooms.length],
  );

  return (
    <AdminLayout>
      <div className=" space-y-8 rounded-3xl bg-[#f8f3ec] px-4 pb-10 pt-6 sm:px-6">
        <SectionHeader
          eyebrow="Rooms"
          title="Rooms Management"
          subtitle="Update room availability, pricing, and readiness for arrivals."
          actions={
            <div className="flex items-center gap-2 rounded-full border border-[#eadfd2] bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#5a4a3b]">
              <BedDouble className="h-4 w-4 text-[#b28a5b]" />
              {totalRoomsLabel}
            </div>
          }
        />

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-2xl border border-[#eadfd2] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#7b6c5c]">
                  Inventory
                </p>
                <p className="mt-2 text-lg font-semibold text-[#1d2b3a]">
                  Room overview
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPage(1)}
                className="flex items-center gap-2 rounded-full border border-[#eadfd2] bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#5a4a3b]"
              >
                <RefreshCw className="h-4 w-4" />
                Refresh
              </button>
            </div>

            {isLoading ? (
              <p className="mt-6 text-sm text-[#6c6358]">Loading rooms...</p>
            ) : isError ? (
              <p className="mt-6 text-sm text-[#9b4a3b]">
                Unable to load rooms.
              </p>
            ) : rooms.length === 0 ? (
              <p className="mt-6 text-sm text-[#6c6358]">No rooms found.</p>
            ) : (
              <div className="mt-6 overflow-x-auto">
                <table className="min-w-full text-left text-sm text-[#3f3b36]">
                  <thead className="text-[11px] uppercase tracking-[0.3em] text-[#7b6c5c]">
                    <tr className="border-b border-[#eadfd2]">
                      <th className="py-3 pr-4">Room</th>
                      <th className="py-3 pr-4">Type</th>
                      <th className="py-3 pr-4">Price</th>
                      <th className="py-3 pr-4">Capacity</th>
                      <th className="py-3 pr-4">Availability</th>
                      <th className="py-3 pr-4">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rooms.map((room) => (
                      <tr
                        key={room.id}
                        className="border-b border-[#f0e8dc] last:border-b-0"
                      >
                        <td className="py-4 pr-4">
                          <div className="flex flex-col">
                            <span className="font-medium">{room.title}</span>
                            <span className="text-xs text-[#7b6c5c]">
                              #{room.roomNumber}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 pr-4 text-xs uppercase tracking-[0.2em] text-[#7b6c5c]">
                          {room.type}
                        </td>
                        <td className="py-4 pr-4 font-semibold text-[#1d2b3a]">
                          {formatCurrency(room.price)}
                        </td>
                        <td className="py-4 pr-4">{room.capacity}</td>
                        <td className="py-4 pr-4">{availabilityBadge(room)}</td>
                        <td className="py-4 pr-4">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleSelectRoom(room)}
                              className="flex items-center gap-2 rounded-full border border-[#eadfd2] bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5a4a3b]"
                            >
                              <Edit3 className="h-3 w-3" />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleToggleAvailability(room.id)}
                              disabled={isToggling}
                              className="rounded-full bg-[#1d2b3a] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white"
                            >
                              Toggle
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="mt-6">
              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-[#eadfd2] bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#7b6c5c]">
                Edit room
              </p>
              <p className="mt-2 text-lg font-semibold text-[#1d2b3a]">
                {selectedRoom ? selectedRoom.title : "Select a room"}
              </p>
              {selectedRoom ? (
                <div className="mt-6 space-y-4">
                  <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#7b6c5c]">
                    Title
                    <input
                      value={String(formState.title ?? "")}
                      onChange={(event) =>
                        handleInputChange("title", event.target.value)
                      }
                      className="mt-2 w-full rounded-xl border border-[#eadfd2] bg-[#fbf7f1] px-3 py-2 text-sm"
                    />
                  </label>
                  <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#7b6c5c]">
                    Price
                    <input
                      type="number"
                      value={Number(formState.price ?? 0)}
                      onChange={(event) =>
                        handleInputChange("price", Number(event.target.value))
                      }
                      className="mt-2 w-full rounded-xl border border-[#eadfd2] bg-[#fbf7f1] px-3 py-2 text-sm"
                    />
                  </label>
                  <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#7b6c5c]">
                    Capacity
                    <input
                      type="number"
                      value={Number(formState.capacity ?? 1)}
                      onChange={(event) =>
                        handleInputChange(
                          "capacity",
                          Number(event.target.value),
                        )
                      }
                      className="mt-2 w-full rounded-xl border border-[#eadfd2] bg-[#fbf7f1] px-3 py-2 text-sm"
                    />
                  </label>
                  <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#7b6c5c]">
                    Room number
                    <input
                      type="number"
                      value={Number(formState.roomNumber ?? 0)}
                      onChange={(event) =>
                        handleInputChange(
                          "roomNumber",
                          Number(event.target.value),
                        )
                      }
                      className="mt-2 w-full rounded-xl border border-[#eadfd2] bg-[#fbf7f1] px-3 py-2 text-sm"
                    />
                  </label>
                  <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#7b6c5c]">
                    Availability
                    <select
                      value={formState.isAvailable ? "available" : "occupied"}
                      onChange={(event) =>
                        handleInputChange(
                          "isAvailable",
                          event.target.value === "available",
                        )
                      }
                      className="mt-2 w-full rounded-xl border border-[#eadfd2] bg-[#fbf7f1] px-3 py-2 text-sm"
                    >
                      <option value="available">Available</option>
                      <option value="occupied">Occupied</option>
                    </select>
                  </label>
                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={isSaving}
                    className="w-full rounded-full bg-[#1d2b3a] px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white"
                  >
                    {isSaving ? "Saving" : "Save changes"}
                  </button>
                </div>
              ) : (
                <p className="mt-6 text-sm text-[#6c6358]">
                  Select a room from the table to edit its details.
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-[#eadfd2] bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#7b6c5c]">
                Create room
              </p>
              <p className="mt-2 text-lg font-semibold text-[#1d2b3a]">
                Add a new room
              </p>
              <div className="mt-6 space-y-4">
                <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#7b6c5c]">
                  Title
                  <input
                    value={String(createState.title ?? "")}
                    onChange={(event) =>
                      handleCreateChange("title", event.target.value)
                    }
                    className="mt-2 w-full rounded-xl border border-[#eadfd2] bg-[#fbf7f1] px-3 py-2 text-sm"
                  />
                </label>
                <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#7b6c5c]">
                  Description
                  <textarea
                    value={String(createState.description ?? "")}
                    onChange={(event) =>
                      handleCreateChange("description", event.target.value)
                    }
                    className="mt-2 w-full rounded-xl border border-[#eadfd2] bg-[#fbf7f1] px-3 py-2 text-sm"
                    rows={3}
                  />
                </label>
                <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#7b6c5c]">
                  Price
                  <input
                    type="number"
                    value={Number(createState.price ?? 0)}
                    onChange={(event) =>
                      handleCreateChange("price", Number(event.target.value))
                    }
                    className="mt-2 w-full rounded-xl border border-[#eadfd2] bg-[#fbf7f1] px-3 py-2 text-sm"
                  />
                </label>
                <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#7b6c5c]">
                  Capacity
                  <input
                    type="number"
                    value={Number(createState.capacity ?? 1)}
                    onChange={(event) =>
                      handleCreateChange("capacity", Number(event.target.value))
                    }
                    className="mt-2 w-full rounded-xl border border-[#eadfd2] bg-[#fbf7f1] px-3 py-2 text-sm"
                  />
                </label>
                <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#7b6c5c]">
                  Room number
                  <input
                    type="number"
                    value={Number(createState.roomNumber ?? 0)}
                    onChange={(event) =>
                      handleCreateChange(
                        "roomNumber",
                        Number(event.target.value),
                      )
                    }
                    className="mt-2 w-full rounded-xl border border-[#eadfd2] bg-[#fbf7f1] px-3 py-2 text-sm"
                  />
                </label>
                <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#7b6c5c]">
                  Hotel ID
                  <input
                    type="number"
                    value={Number(createState.hotelId ?? 0)}
                    onChange={(event) =>
                      handleCreateChange("hotelId", Number(event.target.value))
                    }
                    className="mt-2 w-full rounded-xl border border-[#eadfd2] bg-[#fbf7f1] px-3 py-2 text-sm"
                  />
                </label>
                <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#7b6c5c]">
                  Type
                  <select
                    value={String(createState.type ?? "single")}
                    onChange={(event) =>
                      handleCreateChange("type", event.target.value)
                    }
                    className="mt-2 w-full rounded-xl border border-[#eadfd2] bg-[#fbf7f1] px-3 py-2 text-sm"
                  >
                    <option value="single">Single</option>
                    <option value="double">Double</option>
                    <option value="suite">Suite</option>
                  </select>
                </label>
                <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#7b6c5c]">
                  Availability
                  <select
                    value={createState.isAvailable ? "available" : "occupied"}
                    onChange={(event) =>
                      handleCreateChange(
                        "isAvailable",
                        event.target.value === "available",
                      )
                    }
                    className="mt-2 w-full rounded-xl border border-[#eadfd2] bg-[#fbf7f1] px-3 py-2 text-sm"
                  >
                    <option value="available">Available</option>
                    <option value="occupied">Occupied</option>
                  </select>
                </label>
                <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#7b6c5c]">
                  Images (comma separated URLs)
                  <input
                    value={(createState.images ?? []).join(", ")}
                    onChange={(event) =>
                      handleCreateChange(
                        "images",
                        event.target.value
                          .split(",")
                          .map((value) => value.trim())
                          .filter(Boolean),
                      )
                    }
                    className="mt-2 w-full rounded-xl border border-[#eadfd2] bg-[#fbf7f1] px-3 py-2 text-sm"
                  />
                </label>
                <button
                  type="button"
                  onClick={handleCreateRoom}
                  disabled={isCreating}
                  className="w-full rounded-full bg-[#1d2b3a] px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white"
                >
                  {isCreating ? "Creating" : "Create room"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
