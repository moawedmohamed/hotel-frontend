import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { reviewsApi } from "../api/reviewsApi";
import type { CreateReviewPayload } from "../types/review.types";

interface ApiError {
    message?: string;
    error?: string;
}

export const getReviewErrorMessage = (error: unknown): string => {
    const axiosError = error as AxiosError<ApiError>;
    const responseData = axiosError.response?.data;
    return (
        responseData?.message ||
        responseData?.error ||
        axiosError.message ||
        "Unable to submit your review. Please try again."
    );
};

export const useCreateReview = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: CreateReviewPayload) =>
            reviewsApi.createReview(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["reviews"] });
        },
        meta: {
            getErrorMessage: getReviewErrorMessage,
        },
    });
};
