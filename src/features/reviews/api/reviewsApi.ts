import axiosInstance from "../../../shared/api/axios";
import type { CreateReviewPayload, Review } from "../types/review.types";

export const reviewsApi = {
    listReviews: async (): Promise<Review[]> => {
        const response = await axiosInstance.get<Review[]>("/reviews");
        return response.data;
    },
    createReview: async (payload: CreateReviewPayload): Promise<Review> => {
        const response = await axiosInstance.post<Review>("/reviews", payload);
        return response.data;
    },
};