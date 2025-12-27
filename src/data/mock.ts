import type { Ride, RideRequest } from '@/types/models';

export const mockRides: Ride[] = [
  {
    id: 'ride_1',
    hostName: 'Alice',
    from: 'Dublin City',
    to: 'Swords',
    dateTimeISO: new Date(Date.now() + 3600_000).toISOString(),
    pricePerSeat: 5,
    seatsTotal: 3,
    seatsAvailable: 2,
  },
  {
    id: 'ride_2',
    hostName: 'Amit',
    from: 'Tallaght',
    to: 'Grand Canal Dock',
    dateTimeISO: new Date(Date.now() + 2 * 3600_000).toISOString(),
    pricePerSeat: 6,
    seatsTotal: 4,
    seatsAvailable: 3,
  },
];

export const mockRequestsForHost: RideRequest[] = [
  {
    id: 'req_1',
    rideId: 'ride_1',
    riderName: 'Yusuf',
    seatsRequested: 1,
    status: 'PENDING',
    createdAtISO: new Date().toISOString(),
  },
];
