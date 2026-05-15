import { useQuery } from "@tanstack/react-query";
import { adminGuestsApi } from "../api/adminGuestsApi";
import type { Guest } from "../../guest/types/guest.types";

export const useAdminGuests = () => {
  return useQuery<Guest[]>({
    queryKey: ["admin", "guests"],
    queryFn: adminGuestsApi.getGuests,
    staleTime: 1000 * 60,
  });
};
