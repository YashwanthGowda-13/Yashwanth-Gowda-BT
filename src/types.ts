export interface Seat {
  id: string;
  row: string;
  number: number;
  status: 'available' | 'booked';
  bookedBy?: string;
  updatedAt: any;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  text: string;
  reply?: string;
  createdAt: any;
}

export interface Actor {
  id: string;
  name: string;
  role: string;
  photo: string;
}

export interface DramaDetails {
  id?: string;
  name: string;
  duration: string;
  category: string;
  poster: string;
  description?: string;
  castIntro?: string;
}
