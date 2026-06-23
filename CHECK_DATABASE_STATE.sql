/**
 * DIAGNOSTIC: Check current state of posts table
 * Run this FIRST to see what exists
 */

-- Check if table exists and how many rows
SELECT 
  'posts' as table_name,
  COUNT(*) as row_count,
  CASE 
    WHEN COUNT(*) = 0 THEN 'TABLE EMPTY - INSERT DATA'
    ELSE 'TABLE HAS ' || COUNT(*) || ' POSTS'
  END as status
FROM posts;

-- Show all posts if any exist
SELECT id, title, slug, category FROM posts;

-- Check RLS policies
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  qual,
  with_check
FROM pg_policies
WHERE tablename = 'posts';
