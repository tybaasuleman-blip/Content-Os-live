/**
 * Sample SQL to create the posts table in Supabase
 * Run this in your Supabase SQL Editor (https://app.supabase.com -> SQL Editor)
 * 
 * NOTE: If you get "relation already exists", the table is already created.
 * Just run the INSERT section below to add sample data.
 */

-- Create posts table (if it doesn't exist)
CREATE TABLE IF NOT EXISTS posts (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  category TEXT,
  content TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index on slug for faster queries (if it doesn't exist)
CREATE INDEX IF NOT EXISTS idx_posts_slug ON posts(slug);

-- Insert sample data (only if table is empty)
INSERT INTO posts (title, slug, category, content)
VALUES
  (
    'Getting Started with Next.js',
    'getting-started-nextjs',
    'Tutorial',
    '<h2>Introduction</h2><p>Next.js is a React framework for building web applications.</p><p>It provides features like file-based routing, API routes, and Server-Side Rendering (SSR).</p><h2>Key Features</h2><ul><li>File-based routing</li><li>API routes</li><li>Static generation</li><li>Server-side rendering</li></ul>'
  ),
  (
    'Understanding Supabase',
    'understanding-supabase',
    'Database',
    '<h2>What is Supabase?</h2><p>Supabase is an open-source Firebase alternative that provides:</p><ul><li>PostgreSQL database</li><li>Real-time subscriptions</li><li>Authentication</li><li>Storage</li></ul><p>Perfect for full-stack applications!</p>'
  ),
  (
    'Building a Blog with Next.js and Supabase',
    'blog-nextjs-supabase',
    'Tutorial',
    '<h2>Complete Guide</h2><p>This guide covers building a modern blog system with Next.js and Supabase.</p><p>Topics covered:</p><ul><li>Setting up Supabase</li><li>Creating database schema</li><li>Fetching data in Next.js</li><li>Displaying posts</li><li>SEO optimization</li></ul>'
  );
