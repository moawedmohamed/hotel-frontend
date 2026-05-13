export interface Review {
    id: number;
    rating: number;
    comment: string;
    hotelId: number;
    reservationId: number;
    createdAt?: string;
    updatedAt?: string;
    hotel?: {
        id: number;
        name?: string;
        city?: string;
    };
    reservation?: {
        id: number;
        checkIn?: string;
        checkOut?: string;
    };
}

export interface CreateReviewPayload {
    rating: number;
    comment?: string;
    hotelId: number;
    reservationId: number;
}
