import { Event, UserTier } from '@/types';
import { Calendar, Crown } from 'lucide-react';

interface EventCardProps {
  event: Event;
  userTier: UserTier;
}

const tierColors = {
  free: 'bg-gray-100 text-gray-800',
  silver: 'bg-gray-200 text-gray-800',
  gold: 'bg-yellow-100 text-yellow-800',
  platinum: 'bg-purple-100 text-purple-800'
};

const tierIcons = {
  free: '👤',
  silver: '🥈',
  gold: '🥇',
  platinum: '💎'
};

export default function EventCard({ event, userTier }: EventCardProps) {
  const tierOrder: UserTier[] = ['free', 'silver', 'gold', 'platinum'];
  const userTierIndex = tierOrder.indexOf(userTier);
  const eventTierIndex = tierOrder.indexOf(event.tier);
  const isAccessible = eventTierIndex <= userTierIndex;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={`bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105 ${
      !isAccessible ? 'opacity-75' : ''
    }`}>
      <div className="relative">
        <img
          src={event.image_url || 'https://via.placeholder.com/400x200?text=Event'}
          alt={event.title}
          className={`w-full h-48 object-cover ${!isAccessible ? 'grayscale' : ''}`}
        />
        <div className="absolute top-2 right-2">
          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${tierColors[event.tier]}`}>
            {tierIcons[event.tier]} {event.tier.toUpperCase()}
          </span>
        </div>
        {!isAccessible && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white rounded-lg p-3 text-center">
              <Crown className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
              <p className="text-sm font-semibold text-gray-900">Premium Event</p>
              <p className="text-xs text-gray-600">Upgrade to access</p>
            </div>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
        <p className="text-gray-600 mb-4 line-clamp-3">{event.description}</p>
        
        <div className="flex items-center text-gray-500 mb-4">
          <Calendar className="w-4 h-4 mr-2" />
          <span className="text-sm">{formatDate(event.event_date)}</span>
        </div>

        {!isAccessible && (
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-md p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Crown className="w-4 h-4 text-yellow-600 mr-2" />
                <span className="text-sm font-medium text-yellow-800">
                  Upgrade to {event.tier.charAt(0).toUpperCase() + event.tier.slice(1)} to access this event
                </span>
              </div>
              <button className="px-3 py-1 bg-yellow-600 text-white text-xs rounded-full hover:bg-yellow-700 transition-colors">
                Upgrade
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
} 