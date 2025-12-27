export type UserRole = 'HOST' | 'RIDER';

export type Ride = {
  id: string;
  hostName: string;
  from: string;
  to: string;
  dateTimeISO: string;
  pricePerSeat: number;
  seatsTotal: number;
  seatsAvailable: number;
};

export type RideRequestStatus = 'PENDING' | 'ACCEPTED' | 'DECLINED' | 'CANCELLED';

export type RideRequest = {
  id: string;
  rideId: string;
  riderName: string;
  seatsRequested: number;
  status: RideRequestStatus;
  createdAtISO: string;
};
