'use client';

import { useUser } from '@clerk/nextjs';
import { useState } from 'react';
import { Crown, ArrowUp } from 'lucide-react';

const tiers = [
  { name: 'free', label: 'Free', icon: '👤', color: 'bg-gray-100 text-gray-800' },
  { name: 'silver', label: 'Silver', icon: '🥈', color: 'bg-gray-200 text-gray-800' },
  { name: 'gold', label: 'Gold', icon: '🥇', color: 'bg-yellow-100 text-yellow-800' },
  { name: 'platinum', label: 'Platinum', icon: '💎', color: 'bg-purple-100 text-purple-800' }
];

export default function TierUpgrade() {
  const { user } = useUser();
  const [isUpdating, setIsUpdating] = useState(false);
  const [currentTier, setCurrentTier] = useState(() => {
    if (!user) return 'free';
    return (user.unsafeMetadata?.tier as string) || 'free';
  });

  const handleTierUpgrade = async (newTier: string) => {
    if (!user) return;
    
    setIsUpdating(true);
    try {
      // Simulate API call to update user tier
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update local state
      setCurrentTier(newTier);
      
      // Update the user's metadata in Clerk (this will persist the change)
      await user.update({ 
        unsafeMetadata: { 
          tier: newTier 
        } 
      });
      
      // Force a page refresh to update the header
      window.location.reload();
      
      console.log(`Tier upgraded to ${newTier}`);
    } catch (error) {
      console.error('Error upgrading tier:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const getCurrentTierIndex = () => {
    return tiers.findIndex(tier => tier.name === currentTier);
  };

  const getAvailableUpgrades = () => {
    const currentIndex = getCurrentTierIndex();
    return tiers.slice(currentIndex + 1);
  };

  if (!user) return null;

  const currentTierData = tiers.find(tier => tier.name === currentTier);
  const availableUpgrades = getAvailableUpgrades();

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Your Tier</h3>
        <div className={`px-3 py-1 rounded-full text-sm font-semibold ${currentTierData?.color}`}>
          {currentTierData?.icon} {currentTierData?.label}
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm text-gray-600 mb-2">
          Current access: {currentTierData?.label} tier and below
        </p>
        <div className="flex space-x-2">
          {tiers.map((tier, index) => (
            <div
              key={tier.name}
              className={`px-2 py-1 rounded text-xs ${
                index <= getCurrentTierIndex() 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-gray-100 text-gray-400'
              }`}
            >
              {tier.icon} {tier.label}
            </div>
          ))}
        </div>
      </div>

      {availableUpgrades.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-2">Upgrade Your Tier</h4>
          <div className="space-y-2">
            {availableUpgrades.map((tier) => (
              <button
                key={tier.name}
                onClick={() => handleTierUpgrade(tier.name)}
                disabled={isUpdating}
                className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50"
              >
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${tier.color}`}>
                    {tier.icon} {tier.label}
                  </span>
                  <span className="text-sm text-gray-600">
                    Access {tier.label} and below events
                  </span>
                </div>
                <ArrowUp className="w-4 h-4 text-gray-400" />
              </button>
            ))}
          </div>
        </div>
      )}

      {isUpdating && (
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">Updating tier...</p>
        </div>
      )}
    </div>
  );
} 