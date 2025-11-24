export interface BaseTrip {
  id: string;
  number: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  seatsAvailable: number;
  price1st: number; // Maps to Business for flights
  price2nd: number; // Maps to Economy for flights
}

export interface Train extends BaseTrip {
  type: 'train';
  name: string;
}

export interface Flight extends BaseTrip {
  type: 'flight';
  airline: string;
}

export type Trip = Train | Flight;

export interface Seat {
  id: string;
  row: number;
  col: string;
  isBooked: boolean;
  type: 'standard' | 'table';
  class: '1st' | '2nd';
}

export interface Booking {
  id: string;
  trip: Trip;
  seats: Seat[];
  date: string;
  passengerName: string;
  totalPrice: number;
  qrCodeUrl: string;
}

export type Screen = 'dashboard' | 'seat-selection' | 'ticket';

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}