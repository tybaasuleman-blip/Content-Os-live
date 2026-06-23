#!/bin/bash

# Supabase credentials
SUPABASE_URL="https://xrikunpldkbbrorltsro.supabase.co"
SUPABASE_ANON_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhyaWt1bnBsZGtiYnJvcmx0c3JvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIyMzc4OTAsImV4cCI6MjA5NzgxMzg5MH0.oISzoTtwByyisD2df0ZCS4YapAgs-y4HQIfvJMLYPBM"

echo "⚠️  RLS policy is blocking INSERT operations."
echo ""
echo "📋 To fix this, visit your Supabase dashboard:"
echo "1. Go to: https://app.supabase.com/project/xrikunpldkbbrorltsro/auth/policies"
echo "2. Click on 'posts' table"
echo "3. Click 'New Policy' and select 'For full customization'"
echo "4. Use these settings:"
echo "   - Name: 'Enable insert for all users'"
echo "   - Command: INSERT"
echo "   - Target role: authenticated, anon"
echo "   - Using expression: true"
echo "   - WITH CHECK expression: true"
echo "5. Click Save"
echo ""
echo "Once the policy is added, run this again:"
echo "  node scripts/insert-posts.js"
