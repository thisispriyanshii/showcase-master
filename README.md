# Event Showcase

A responsive web application that allows logged-in users to view show events based on their user tier (Free, Silver, Gold, Platinum). Users can only see events available to their tier or any lower tier.

## 🚀 Tech Stack

- **Frontend**: Next.js 14 (App Router)
- **Authentication**: Clerk.dev
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS

## 📋 Features

- ✅ User authentication with Clerk.dev
- ✅ Tier-based event filtering
- ✅ Responsive design with Tailwind CSS
- ✅ Loading states and error handling
- ✅ Upgrade prompts for higher tier events
- ✅ Clean, modern UI

## 🛠️ Setup Instructions

### 1. Clone and Install Dependencies

```bash
npm install
```

### 2. Environment Variables

The `.env.local` file is already configured with your credentials:

- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 3. Database Setup

Create the events table in your Supabase database:

```sql
CREATE TABLE events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  event_date TIMESTAMP WITH TIME ZONE NOT NULL,
  image_url TEXT,
  tier TEXT CHECK (tier IN ('free', 'silver', 'gold', 'platinum')) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 4. Seed the Database

Run the seeding script to populate the database with sample events:

```bash
node scripts/seed-events.js
```

This will create 8 sample events:
- 2 Free tier events
- 2 Silver tier events  
- 2 Gold tier events
- 2 Platinum tier events

### 5. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🎯 How It Works

### Authentication
- Users must sign in using Clerk.dev
- User tier is stored in Clerk metadata (`tier: "silver"`)
- Default tier is "free" if not specified

### Tier-Based Filtering
- Free users see only Free events
- Silver users see Free + Silver events
- Gold users see Free + Silver + Gold events
- Platinum users see all events

### Event Display
- Events are displayed in responsive cards
- Each card shows title, description, date, and tier badge
- Higher tier events show upgrade prompts for lower tier users
- Events are sorted by date

## 🎨 UI Components

- **Header**: Shows user tier and authentication status
- **EventCard**: Displays individual event information
- **Loading States**: Smooth loading animations
- **Error Handling**: User-friendly error messages

## 🔧 Customization

### Adding New Events
Add events directly to the Supabase database or modify the seeding script.

### Changing User Tiers
Update the user's `tier` metadata in Clerk.dev dashboard.

### Styling
Modify Tailwind classes in the components to customize the appearance.

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (3-column grid)
- Tablet (2-column grid)
- Mobile (1-column grid)

## 🚀 Deployment

The application can be deployed to Vercel, Netlify, or any other Next.js-compatible platform.

## 📄 License

MIT License 