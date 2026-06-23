# 🔍 Supabase "No Posts Found" - Debugging Checklist

## Step 1: Run the Debug Page
**Visit: http://localhost:3000/debug**

This page will tell you:
- ✓ Environment variables loaded correctly
- ✓ Supabase connection working
- ✓ Posts table exists and returns data
- ✓ Table schema/columns

---

## Step 2: Interpret the Debug Results

### ✅ If you see posts in the debug page:
The database has data. The issue is likely in the main page display.
**Solution:** Check `app/page.tsx` - the query is correct, so ensure data isn't being filtered out.

### ❌ If "Posts table is EMPTY":
The database has no data.
**Solution:** Run the SQL in `SETUP_DATABASE.sql` to create the table and insert sample data.

### ❌ If "Posts table is UNREACHABLE":
Connection issue with Supabase.
**Solution:** 
1. Check `.env.local` has correct credentials
2. Verify Supabase project is active
3. Verify RLS policies allow anonymous read access

---

## Step 3: Verify Supabase Configuration

### Check Row-Level Security (RLS) Policies
Your `posts` table needs to allow **public read** access. In Supabase:

1. Go to **Tables** → Select `posts` table
2. Click **RLS** tab
3. Enable RLS and add this policy:

```sql
CREATE POLICY "Enable read access for all users" ON posts
FOR SELECT
USING (true);
```

### Check Table Exists
In Supabase SQL Editor, run:
```sql
SELECT * FROM posts LIMIT 5;
```

If you see the error "relation 'posts' does not exist", run `SETUP_DATABASE.sql`.

---

## Step 4: Database Setup (If Empty)

### Option A: Use Supabase UI
1. Go to **SQL Editor** in your Supabase dashboard
2. Copy the content from `SETUP_DATABASE.sql`
3. Paste and run it
4. Verify by running: `SELECT * FROM posts;`

### Option B: Use CLI
```bash
# If you have Supabase CLI installed
supabase db push
```

---

## Step 5: Verify Frontend Query

The `app/page.tsx` query:
```typescript
const { data, error } = await supabase.from("posts").select("*")
```

This is **correct**. If data exists in Supabase, it will be fetched.

---

## Common Issues & Fixes

| Issue | Cause | Fix |
|-------|-------|-----|
| "No posts found" displays but debug shows data | Column mismatch | Verify columns: `id, title, slug, category, content` |
| Debug shows empty table | No data inserted | Run `SETUP_DATABASE.sql` |
| Error: "relation 'posts' does not exist" | Table not created | Run `SETUP_DATABASE.sql` |
| Connection error in debug | RLS policy blocks access | Allow public SELECT access |
| `null` values in debug | Invalid credentials | Verify `.env.local` |

---

## Next: Exact Code Issues

If debug shows data but UI still shows "No posts found", check:

1. **Did the query execute?** Add logging:
```typescript
const { data, error } = await supabase.from("posts").select("*")
console.log("Posts query result:", { data, error })
```

2. **Is data rendering?** In `app/page.tsx`:
```typescript
{data && data.length === 0 && <p>No posts found</p>}  // This shows only if data is []
{data?.map((post) => (...))}  // This renders posts if data exists
```

---

## Summary

1. **Visit `/debug`** → See what's happening
2. **If empty** → Run `SETUP_DATABASE.sql`
3. **If error** → Check RLS policies
4. **If showing data but no UI** → Check filtering logic

Your setup is **correct**. The issue is likely:
- **85%** Empty database (no posts table or no data)
- **10%** RLS policy blocks anonymous access
- **5%** Column name mismatch
