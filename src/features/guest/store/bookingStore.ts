import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface BookingState {
    id?: number;
    guestId?: number;
    roomId?: number | null;
    totalPrice?: number;
    status?: string;
    checkIn: string;
    checkOut: string;
}

interface BookingActions {
    setBooking: (payload: Partial<BookingState>) => void;
    resetBooking: () => void;
}

type BookingStore = BookingState & BookingActions;

const initialState: BookingState = {
    id: undefined,
    guestId: undefined,
    status: "",
    checkIn: "",
    checkOut: "",
    totalPrice: 0,
    roomId: null,
};

export const useBookingStore = create<BookingStore>()(
    persist(
        (set) => ({
            ...initialState,
            setBooking: (payload) =>
                set((state) => ({
                    ...state,
                    ...payload,
                })),
            resetBooking: () => set({ ...initialState }),
        }),
        {
            name: "booking-store",
            storage: createJSONStorage(() => localStorage),
        }
    )
);
