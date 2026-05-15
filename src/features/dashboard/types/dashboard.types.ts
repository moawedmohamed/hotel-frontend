export type ReportRange = "week" | "month" | "year";

export interface DashboardStats {
  totalUsers: number;
  totalHotels: number;
  totalRooms: number;
  availableRooms: number;
  occupancyRate: string;
  totalReservations: number;
  pendingReservations: number;
  confirmedReservations: number;
  cancelledReservations: number;
  totalRevenue: number;
  monthlyRevenue: number;
}

export interface RevenuePoint {
  month: string;
  revenue: number;
}

export interface TopBookedRoom {
  roomId: number;
  title: string;
  totalBookings: number;
}

export interface ReservationStatusCount {
  status: string;
  count: number;
}

export interface ReportsResult {
  revenueByMonth: RevenuePoint[];
  topBookedRooms: TopBookedRoom[];
  reservationsByStatus: ReservationStatusCount[];
}

export interface AdminReservationGuest {
  username: string;
  email: string;
}

export interface AdminReservationRoom {
  title: string;
  roomNumber: number;
}

export interface AdminReservation {
  id: number;
  status: string;
  totalPrice: number | string;
  numberOfNights: number;
  checkIn: string;
  checkOut: string;
  createdAt: string;
  guest?: AdminReservationGuest;
  room?: AdminReservationRoom;
}

export interface AdminReservationsResponse {
  data: AdminReservation[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
