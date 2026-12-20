import type { NavigatorScreenParams } from '@react-navigation/native';

export interface Cafe {
  id: string;
  name: string;
  address: string;
  rating: number;
  price: string;
  tags: string[];
  lat: number;
  lng: number;
  desc: string;
  ratingCounts: number[];
}

export interface Booking {
  id: string;
  cafe: Cafe;
  name: string;
  phone: string;
  guests: number;
  // ISO date string
  when: string;
  note: string;
  remind: boolean;
}

export interface CafeWithDistance extends Cafe {
  km?: number | null;
}

export type RootStackParamList = {
  Home: undefined;
  Detail: { cafe: Cafe };
  Booking: { cafe: Cafe };
};

export type TabParamList = {
  Explore: NavigatorScreenParams<RootStackParamList>;
  Map: undefined;
  Favorites: undefined;
  Profile: undefined;
};
