import { supabase } from './supabase';
import { Event, UserTier } from '@/types';

const tierOrder: UserTier[] = ['free', 'silver', 'gold', 'platinum'];

export async function getEvents(userTier: UserTier): Promise<Event[]> {
  const userTierIndex = tierOrder.indexOf(userTier);
  const accessibleTiers = tierOrder.slice(0, userTierIndex + 1);

  const { data, error } = await supabase
    .from('events')
    .select('*')
    .in('tier', accessibleTiers)
    .order('event_date', { ascending: true });

  if (error) {
    console.error('Error fetching events:', error);
    return [];
  }

  return data || [];
}

export async function getAllEvents(): Promise<Event[]> {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .order('event_date', { ascending: true });

  if (error) {
    console.error('Error fetching all events:', error);
    return [];
  }

  return data || [];
} 