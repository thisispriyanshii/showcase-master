'use client';

import { useUser } from '@clerk/nextjs';
import TierUpgrade from '@/components/TierUpgrade';
import Header from '@/components/Header';

export default function TestTierPage() {
  const { user, isLoaded } = useUser();

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Please Sign In to Test Tier Upgrades
            </h1>
            <p className="text-gray-600">
              You need to be signed in to test the tier upgrade functionality.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const getUserTier = () => {
    const tier = user.unsafeMetadata?.tier as string;
    return (tier === 'silver' || tier === 'gold' || tier === 'platinum') ? tier : 'free';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Tier Upgrade Test
          </h1>
          <p className="text-gray-600">
            Test the tier upgrade functionality. Your current tier is shown in the header.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Current Status</h2>
          <div className="space-y-2">
            <p className="text-sm text-gray-600">
              <strong>User ID:</strong> {user.id}
            </p>
            <p className="text-sm text-gray-600">
              <strong>Current Tier:</strong> {getUserTier().toUpperCase()}
            </p>
            <p className="text-sm text-gray-600">
              <strong>Metadata:</strong> {JSON.stringify(user.unsafeMetadata)}
            </p>
          </div>
        </div>

        <TierUpgrade />

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">How to Test</h3>
          <ol className="list-decimal list-inside space-y-2 text-sm text-blue-800">
            <li>Click on an upgrade button (e.g., "Silver" or "Gold")</li>
            <li>Wait for the loading animation to complete</li>
            <li>Check that the tier in the header updates</li>
            <li>Refresh the page to verify the change persists</li>
            <li>Go back to the main page to see filtered events</li>
          </ol>
        </div>
      </main>
    </div>
  );
} 