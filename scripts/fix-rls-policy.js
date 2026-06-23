import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://xrikunpldkbbrorltsro.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhyaWt1bnBsZGtiYnJvcmx0c3JvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIyMzc4OTAsImV4cCI6MjA5NzgxMzg5MH0.oISzoTtwByyisD2df0ZCS4YapAgs-y4HQIfvJMLYPBM";
const supabase = createClient(supabaseUrl, supabaseKey);

async function fixRLS() {
  console.log("🔧 Attempting to create RLS policies...");
  
  try {
    // Use the Postgres client to execute raw SQL
    const { error } = await supabase.rpc("execute_sql", {
      sql: `
        DROP POLICY IF EXISTS "Enable read access for all users" ON posts;
        DROP POLICY IF EXISTS "Enable insert for all users" ON posts;
        
        CREATE POLICY "Enable read access for all users"
        ON posts FOR SELECT
        USING (true);
        
        CREATE POLICY "Enable insert for all users"
        ON posts FOR INSERT
        WITH CHECK (true);
      `
    });

    if (error) {
      console.log("❌ RPC approach failed (expected, using SQL approach instead)");
      
      // Alternative: just try the SELECT which should work
      const { data, error: selectError } = await supabase
        .from("posts")
        .select("count(*)")
        .single();
      
      if (selectError) {
        console.log("ℹ️  RLS policy issue detected. You'll need to:");
        console.log("1. Go to Supabase Dashboard → Authentication → Policies");
        console.log("2. For 'posts' table, ADD policy:");
        console.log("   - Name: 'Enable insert for all users'");
        console.log("   - Target role: anon");
        console.log("   - Allowed operation: INSERT");
        console.log("   - Policy: `true`");
        process.exit(0);
      }
    } else {
      console.log("✅ RLS policies updated successfully!");
    }
  } catch (err) {
    console.log("ℹ️  RLS policy needs manual update via Supabase dashboard.");
    console.log("Instructions: Add INSERT policy allowing anonymous users to insert.");
    process.exit(0);
  }
}

fixRLS();
