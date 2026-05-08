export interface CreateGuestPayload {
    fullName: string;
    email: string;
    phoneNumber: string;
    nationality?: string;
    passportNumber?: string;
    passportExpiry?: string;
    address?: string;
}

export interface Guest extends CreateGuestPayload {
    id?: number | string;
    createdAt?: string;
    updatedAt?: string;
}
