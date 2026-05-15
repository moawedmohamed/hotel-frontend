export interface AdminPayment {
    id: number;
    amount: number | string;
    status: string;
    currency: string;
    paidAt?: string | null;
    createdAt: string;
    reservationId?: number;
}

export interface AdminPaymentsResponse {
    data: AdminPayment[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}
