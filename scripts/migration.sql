-- ============================================================================
-- Content OS: Premium Editorial Platform - Database Migration
-- ============================================================================

-- ADD NEW FIELDS TO POSTS TABLE
ALTER TABLE posts ADD COLUMN IF NOT EXISTS featured_image TEXT;
ALTER TABLE posts ADD COLUMN IF NOT EXISTS featured_image_alt TEXT DEFAULT 'Article featured image';
ALTER TABLE posts ADD COLUMN IF NOT EXISTS excerpt TEXT;
ALTER TABLE posts ADD COLUMN IF NOT EXISTS reading_time INT DEFAULT 5;
ALTER TABLE posts ADD COLUMN IF NOT EXISTS tags TEXT[] DEFAULT '{}';
ALTER TABLE posts ADD COLUMN IF NOT EXISTS seo_title TEXT;
ALTER TABLE posts ADD COLUMN IF NOT EXISTS seo_description TEXT;
ALTER TABLE posts ADD COLUMN IF NOT EXISTS is_featured BOOLEAN DEFAULT FALSE;
ALTER TABLE posts ADD COLUMN IF NOT EXISTS internal_links JSONB DEFAULT '{}';
ALTER TABLE posts ADD COLUMN IF NOT EXISTS external_links JSONB DEFAULT '{}';
ALTER TABLE posts ADD COLUMN IF NOT EXISTS image_prompts JSONB DEFAULT '{}';
ALTER TABLE posts ADD COLUMN IF NOT EXISTS view_count INT DEFAULT 0;
ALTER TABLE posts ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT NOW();

-- CREATE CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS categories (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  icon TEXT,
  color TEXT DEFAULT '#a78bfa',
  created_at TIMESTAMP DEFAULT NOW()
);

-- CREATE RELATED_CONTENT TABLE
CREATE TABLE IF NOT EXISTS related_content (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  post_id BIGINT REFERENCES posts(id) ON DELETE CASCADE,
  related_post_id BIGINT REFERENCES posts(id) ON DELETE CASCADE,
  link_type TEXT DEFAULT 'internal',
  anchor_text TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  CONSTRAINT no_self_relations CHECK (post_id != related_post_id)
);

-- CREATE EXTERNAL_LINKS TABLE
CREATE TABLE IF NOT EXISTS external_links (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  post_id BIGINT REFERENCES posts(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  title TEXT NOT NULL,
  authority_score INT DEFAULT 0,
  position TEXT DEFAULT 'body',
  created_at TIMESTAMP DEFAULT NOW()
);

-- INSERT DEFAULT CATEGORIES
INSERT INTO categories (name, slug, description, icon, color) VALUES
  ('Psychology', 'psychology', 'Deep insights into human behavior and mental patterns', '🧠', '#8b5cf6'),
  ('Relationships', 'relationships', 'Understanding connections and emotional bonds', '💑', '#ec4899'),
  ('Emotional Intelligence', 'emotional-intelligence', 'Master your emotions and empathy', '❤️', '#ef4444'),
  ('Personality', 'personality', 'Discover your personality archetype and growth paths', '✨', '#f59e0b'),
  ('Self Growth', 'self-growth', 'Transform your life through personal development', '🌱', '#10b981')
ON CONFLICT (slug) DO NOTHING;

-- CREATE INDEXES FOR PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_posts_slug ON posts(slug);
CREATE INDEX IF NOT EXISTS idx_posts_category ON posts(category);
CREATE INDEX IF NOT EXISTS idx_posts_created_at ON posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_posts_is_featured ON posts(is_featured);
CREATE INDEX IF NOT EXISTS idx_posts_view_count ON posts(view_count DESC);
CREATE INDEX IF NOT EXISTS idx_related_content_post_id ON related_content(post_id);
CREATE INDEX IF NOT EXISTS idx_external_links_post_id ON external_links(post_id);
CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);

-- ENABLE ROW LEVEL SECURITY
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE related_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE external_links ENABLE ROW LEVEL SECURITY;

-- CREATE RLS POLICIES
CREATE POLICY "Enable select for all users" ON categories
  FOR SELECT USING (TRUE);

CREATE POLICY "Enable select for all users" ON related_content
  FOR SELECT USING (TRUE);

CREATE POLICY "Enable select for all users" ON external_links
  FOR SELECT USING (TRUE);
