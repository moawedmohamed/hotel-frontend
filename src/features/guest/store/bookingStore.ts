import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface BookingState {
    checkIn: string;
    checkOut: string;
    totalPrice: number;
    roomId: number | null;
}

interface BookingActions {
    setBooking: (payload: Partial<BookingState>) => void;
    resetBooking: () => void;
}

type BookingStore = BookingState & BookingActions;

const initialState: BookingState = {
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
