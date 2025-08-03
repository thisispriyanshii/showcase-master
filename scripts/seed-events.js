const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://ylhuvufajsmodxjrqcvs.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlsaHV2dWZhanNtb2R4anJxY3ZzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQxNDI4MzUsImV4cCI6MjA2OTcxODgzNX0.8Vwxmr5-CA1QtTzdAo-yuTpB3A6L9Zj8ZkkwhhdoNBQ';

const supabase = createClient(supabaseUrl, supabaseKey);

const events = [
  // Free tier events
  {
    title: 'Community Meetup',
    description: 'Join us for a casual community meetup where you can network with fellow enthusiasts and share your experiences.',
    event_date: '2024-01-15T18:00:00Z',
    image_url: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=200&fit=crop',
    tier: 'free'
  },
  {
    title: 'Introduction to Web Development',
    description: 'Learn the basics of HTML, CSS, and JavaScript in this beginner-friendly workshop.',
    event_date: '2024-01-20T14:00:00Z',
    image_url: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=200&fit=crop',
    tier: 'free'
  },
  
  // Silver tier events
  {
    title: 'Advanced JavaScript Workshop',
    description: 'Deep dive into modern JavaScript features including ES6+, async/await, and functional programming concepts.',
    event_date: '2024-01-25T16:00:00Z',
    image_url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=200&fit=crop',
    tier: 'silver'
  },
  {
    title: 'React Best Practices',
    description: 'Learn advanced React patterns, performance optimization, and state management strategies.',
    event_date: '2024-01-30T15:00:00Z',
    image_url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=200&fit=crop',
    tier: 'silver'
  },
  
  // Gold tier events
  {
    title: 'Full-Stack Development Masterclass',
    description: 'Comprehensive workshop covering frontend, backend, and database design for modern web applications.',
    event_date: '2024-02-05T10:00:00Z',
    image_url: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=200&fit=crop',
    tier: 'gold'
  },
  {
    title: 'System Architecture Design',
    description: 'Learn to design scalable, maintainable system architectures for enterprise applications.',
    event_date: '2024-02-10T13:00:00Z',
    image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=200&fit=crop',
    tier: 'gold'
  },
  
  // Platinum tier events
  {
    title: 'AI/ML Integration Workshop',
    description: 'Explore cutting-edge AI and machine learning integration techniques for modern applications.',
    event_date: '2024-02-15T09:00:00Z',
    image_url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=200&fit=crop',
    tier: 'platinum'
  },
  {
    title: 'Executive Technology Summit',
    description: 'Exclusive event for technology leaders to discuss industry trends, innovation strategies, and future technologies.',
    event_date: '2024-02-20T08:00:00Z',
    image_url: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=200&fit=crop',
    tier: 'platinum'
  }
];

async function seedEvents() {
  try {
    console.log('🚀 Starting database seeding...');
    
    // Check if table exists
    const { error: tableError } = await supabase
      .from('events')
      .select('id')
      .limit(1);
    
    if (tableError) {
      console.log('❌ Events table not found or RLS is blocking access.');
      console.log('\n📋 Please run these SQL commands in your Supabase SQL editor:');
      console.log(`
-- Create the events table
CREATE TABLE IF NOT EXISTS events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  event_date TIMESTAMP WITH TIME ZONE NOT NULL,
  image_url TEXT,
  tier TEXT CHECK (tier IN ('free', 'silver', 'gold', 'platinum')) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Disable RLS for the events table
ALTER TABLE events DISABLE ROW LEVEL SECURITY;

-- Or if you want to keep RLS, create a policy that allows all operations
-- CREATE POLICY "Allow all operations" ON events FOR ALL USING (true) WITH CHECK (true);
      `);
      return;
    }

    console.log('✅ Events table found. Clearing existing data...');
    
    // Clear existing events
    const { error: deleteError } = await supabase
      .from('events')
      .delete()
      .neq('id', '00000000-0000-0000-0000-000000000000');
    
    if (deleteError) {
      console.error('❌ Error clearing events:', deleteError.message);
      console.log('\n💡 Try disabling RLS on the events table in Supabase dashboard');
      return;
    }

    console.log('✅ Existing data cleared. Inserting new events...');
    
    // Insert new events
    const { data, error } = await supabase
      .from('events')
      .insert(events)
      .select();

    if (error) {
      console.error('❌ Error seeding events:', error.message);
      console.log('\n💡 Make sure RLS is disabled on the events table');
      return;
    }

    console.log('✅ Successfully seeded events:', data.length);
    console.log('\n📅 Events created:');
    data.forEach(event => {
      console.log(`  • ${event.title} (${event.tier})`);
    });
    console.log('\n🎉 Database seeding completed!');
    
  } catch (error) {
    console.error('❌ Unexpected error:', error);
  }
}

seedEvents(); 