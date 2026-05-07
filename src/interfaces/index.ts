export interface PaginationMeta {
    totalItem: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
}
export interface RoomFilters {
    minPrice?: number;
    maxPrice?: number;
    categories?: string[];
    amenities?: string[];
    checkIn?: string;
    checkOut?: string;
}
export interface FilterProps {
    onApplyFilters: (filters: RoomFilters) => void;
}