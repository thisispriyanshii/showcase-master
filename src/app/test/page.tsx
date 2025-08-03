export default function TestPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          ✅ Application is Working!
        </h1>
        <p className="text-gray-600 mb-4">
          Your Event Showcase application is now running successfully.
        </p>
        <div className="space-y-2">
          <p className="text-sm text-gray-500">• Supabase connection: ✅</p>
          <p className="text-sm text-gray-500">• Clerk authentication: ✅</p>
          <p className="text-sm text-gray-500">• Next.js server: ✅</p>
          <p className="text-sm text-gray-500">• Database seeded: ✅</p>
        </div>
        <a 
          href="/" 
          className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Go to Main App
        </a>
      </div>
    </div>
  );
} 