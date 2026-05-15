import { useQuery } from "@tanstack/react-query";
import { adminPaymentsApi } from "../api/adminPaymentsApi";
import type { AdminPaymentsResponse } from "../types/admin.types";

export const useAdminPayments = (page: number, limit: number) => {
    return useQuery<AdminPaymentsResponse>({
        queryKey: ["admin", "payments", page, limit],
        queryFn: () => adminPaymentsApi.getPayments(page, limit),
        placeholderData: (prev) => prev,
    });
};
