export type UserTier = 'free' | 'silver' | 'gold' | 'platinum';

export interface Event {
  id: string;
  title: string;
  description: string;
  event_date: string;
  image_url: string;
  tier: UserTier;
}

export interface User {
  id: string;
  tier: UserTier;
} 