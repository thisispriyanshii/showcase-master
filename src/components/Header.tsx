import { UserButton, useUser } from '@clerk/nextjs';
import { Crown } from 'lucide-react';

export default function Header() {
  const { user, isLoaded } = useUser();
  
  const getUserTier = (): 'free' | 'silver' | 'gold' | 'platinum' => {
    if (!user) return 'free';
    const tier = user.unsafeMetadata?.tier as string;
    return (tier === 'silver' || tier === 'gold' || tier === 'platinum') ? tier : 'free';
  };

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

  if (!isLoaded) {
    return (
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">Event Showcase</h1>
            </div>
            <div className="animate-pulse bg-gray-200 h-8 w-8 rounded-full"></div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-gray-900">Event Showcase</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            {user && (
              <div className="flex items-center space-x-2">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${tierColors[getUserTier()]}`}>
                  {tierIcons[getUserTier()]} {getUserTier().toUpperCase()}
                </span>
                <UserButton afterSignOutUrl="/" />
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
} 