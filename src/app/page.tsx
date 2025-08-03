'use client';

import { useUser } from '@clerk/nextjs';
import { SignIn } from '@clerk/nextjs';
import Header from '@/components/Header';
import EventCard from '@/components/EventCard';
import TierUpgrade from '@/components/TierUpgrade';
import { getEvents, getAllEvents } from '@/lib/events';
import { Event, UserTier } from '@/types';
import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const { user, isLoaded } = useUser();
  const [events, setEvents] = useState<Event[]>([]);
  const [allEvents, setAllEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userTier, setUserTier] = useState<UserTier>('free');

  const getUserTier = (): UserTier => {
    if (!user) return 'free';
    const tier = user.unsafeMetadata?.tier as string;
    return (tier === 'silver' || tier === 'gold' || tier === 'platinum') ? tier : 'free';
  };

  useEffect(() => {
    if (isLoaded && user) {
      const fetchEvents = async () => {
        try {
          setLoading(true);
          const currentTier = getUserTier();
          setUserTier(currentTier);
          
          // Fetch all events to show upgrade prompts
          const allFetchedEvents = await getAllEvents();
          setAllEvents(allFetchedEvents);
          
          // Filter events based on user tier
          const accessibleEvents = allFetchedEvents.filter(event => {
            const tierOrder: UserTier[] = ['free', 'silver', 'gold', 'platinum'];
            const userTierIndex = tierOrder.indexOf(currentTier);
            const eventTierIndex = tierOrder.indexOf(event.tier);
            return eventTierIndex <= userTierIndex;
          });
          
          setEvents(accessibleEvents);
        } catch (err) {
          setError('Failed to load events');
          console.error('Error loading events:', err);
        } finally {
          setLoading(false);
        }
      };

      fetchEvents();
    } else if (isLoaded && !user) {
      setLoading(false);
    }
  }, [isLoaded, user]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-gray-600" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Welcome to Event Showcase
              </h1>
              <p className="text-gray-600">
                Sign in to view events based on your tier
              </p>
            </div>
            <SignIn />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Event Showcase
          </h2>
          <p className="text-gray-600">
            Discover events based on your tier level
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-gray-600" />
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-red-600">{error}</p>
          </div>
        ) : (
          <>
            <TierUpgrade />
            
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Available Events ({events.length} of {allEvents.length})
              </h3>
              <p className="text-gray-600">
                Showing events for {userTier.toUpperCase()} tier and below
              </p>
            </div>

            {events.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600">No events available for your tier</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    userTier={userTier}
                  />
                ))}
              </div>
            )}

            {allEvents.length > events.length && (
              <div className="mt-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Premium Events ({allEvents.length - events.length} available with upgrade)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {allEvents
                    .filter(event => {
                      const tierOrder: UserTier[] = ['free', 'silver', 'gold', 'platinum'];
                      const userTierIndex = tierOrder.indexOf(userTier);
                      const eventTierIndex = tierOrder.indexOf(event.tier);
                      return eventTierIndex > userTierIndex;
                    })
                    .map((event) => (
                      <EventCard
                        key={event.id}
                        event={event}
                        userTier={userTier}
                      />
                    ))}
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
} 