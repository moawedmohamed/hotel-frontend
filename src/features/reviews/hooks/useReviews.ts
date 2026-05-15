import { useQuery } from "@tanstack/react-query";
import { reviewsApi } from "../api/reviewsApi";

export const useReviews = () =>
    useQuery({
        queryKey: ["reviews"],
        queryFn: reviewsApi.listReviews,
        staleTime: 1000 * 30,
    });
