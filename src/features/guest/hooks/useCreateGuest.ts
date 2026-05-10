import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { guestApi } from "../api/guestApi";
import type { CreateGuestPayload } from "../types/guest.types";

interface ApiError {
    message?: string;
}

const getErrorMessage = (error: unknown): string => {
    const axiosError = error as AxiosError<ApiError>;
    return (
        axiosError.response?.data?.message ||
        axiosError.message ||
        "Unable to create guest profile. Please try again."
    );
};

export const useCreateGuest = () =>
    useMutation({
        mutationFn: async (payload: CreateGuestPayload) => guestApi.createGuest(payload),
        meta: {
            getErrorMessage,
        },
    });
