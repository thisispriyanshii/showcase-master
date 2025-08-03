'use client';

import { useState } from 'react';
import { Event, UserTier } from '@/types';
import EventCard from '@/components/EventCard';
import { getAllEvents } from '@/lib/events';
import { useEffect } from 'react';
import { Crown, ArrowUp } from 'lucide-react';

const tiers: UserTier[] = ['free', 'silver', 'gold', 'platinum'];

const tierInfo = {
  free: { name: 'Free', icon: '👤', color: 'bg-gray-100 text-gray-800' },
  silver: { name: 'Silver', icon: '🥈', color: 'bg-gray-200 text-gray-800' },
  gold: { name: 'Gold', icon: '🥇', color: 'bg-yellow-100 text-yellow-800' },
  platinum: { name: 'Platinum', icon: '💎', color: 'bg-purple-100 text-purple-800' }
};

export default function DemoPage() {
  const [selectedTier, setSelectedTier] = useState<UserTier>('free');
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEvents = async () => {
      try {
        setLoading(true);
        const allEvents = await getAllEvents();
        setEvents(allEvents);
      } catch (error) {
        console.error('Error loading events:', error);
      } finally {
        setLoading(false);
      }
    };

    loadEvents();
  }, []);

  const getAccessibleEvents = () => {
    const tierOrder: UserTier[] = ['free', 'silver', 'gold', 'platinum'];
    const userTierIndex = tierOrder.indexOf(selectedTier);
    return events.filter(event => {
      const eventTierIndex = tierOrder.indexOf(event.tier);
      return eventTierIndex <= userTierIndex;
    });
  };

  const getPremiumEvents = () => {
    const tierOrder: UserTier[] = ['free', 'silver', 'gold', 'platinum'];
    const userTierIndex = tierOrder.indexOf(selectedTier);
    return events.filter(event => {
      const eventTierIndex = tierOrder.indexOf(event.tier);
      return eventTierIndex > userTierIndex;
    });
  };

  const accessibleEvents = getAccessibleEvents();
  const premiumEvents = getPremiumEvents();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Tier-Based Event Filtering Demo
          </h1>
          <p className="text-gray-600">
            Simulate different user tiers to see how event access changes
          </p>
        </div>

        {/* Tier Selector */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Select Your Tier</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {tiers.map((tier) => (
              <button
                key={tier}
                onClick={() => setSelectedTier(tier)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedTier === tier
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-center">
                  <div className="text-2xl mb-2">{tierInfo[tier].icon}</div>
                  <div className={`px-2 py-1 rounded-full text-xs font-semibold ${tierInfo[tier].color}`}>
                    {tierInfo[tier].name}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading events...</p>
          </div>
        ) : (
          <>
            {/* Accessible Events */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">
                  Accessible Events ({accessibleEvents.length})
                </h2>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${tierInfo[selectedTier].color}`}>
                  {tierInfo[selectedTier].icon} {tierInfo[selectedTier].name} Tier
                </span>
              </div>
              <p className="text-gray-600 mb-4">
                Events available for {tierInfo[selectedTier].name} tier and below
              </p>
              {accessibleEvents.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {accessibleEvents.map((event) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      userTier={selectedTier}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 bg-gray-50 rounded-lg">
                  <p className="text-gray-600">No events available for this tier</p>
                </div>
              )}
            </div>

            {/* Premium Events */}
            {premiumEvents.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Premium Events ({premiumEvents.length})
                  </h2>
                  <div className="flex items-center space-x-2">
                    <Crown className="w-5 h-5 text-yellow-600" />
                    <span className="text-sm text-yellow-600 font-medium">Upgrade Required</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">
                  These events require a higher tier subscription
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {premiumEvents.map((event) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      userTier={selectedTier}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Tier Summary */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Tier Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Current Access</h4>
                  <div className="space-y-2">
                    {tiers.map((tier, index) => {
                      const tierOrder: UserTier[] = ['free', 'silver', 'gold', 'platinum'];
                      const userTierIndex = tierOrder.indexOf(selectedTier);
                      const isAccessible = index <= userTierIndex;
                      
                      return (
                        <div key={tier} className="flex items-center space-x-2">
                          <div className={`w-4 h-4 rounded-full ${
                            isAccessible ? 'bg-green-500' : 'bg-gray-300'
                          }`}></div>
                          <span className={`text-sm ${
                            isAccessible ? 'text-gray-900' : 'text-gray-400'
                          }`}>
                            {tierInfo[tier].icon} {tierInfo[tier].name} Events
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Event Count</h4>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">
                      Accessible: <span className="font-semibold text-green-600">{accessibleEvents.length}</span>
                    </p>
                    <p className="text-sm text-gray-600">
                      Premium: <span className="font-semibold text-yellow-600">{premiumEvents.length}</span>
                    </p>
                    <p className="text-sm text-gray-600">
                      Total: <span className="font-semibold text-blue-600">{events.length}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
} 