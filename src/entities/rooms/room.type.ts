export interface Room {
    id: number;
    title: string;
    price: number;
    capacity: number;
    roomNumber: number;
    hotelId: number;
    type: string;
    description: string;
    isAvailable: boolean;
    images: string[];
}