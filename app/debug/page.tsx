import { supabase } from "../../lib/supabase"

export default async function DebugPage() {
  // Test 1: Environment Variables
  const envCheck = {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL ? "✓ Set" : "✗ Missing",
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "✓ Set" : "✗ Missing",
  }

  // Test 2: Query Posts Table
  let postsResult = { status: "pending", data: null, error: null }
  try {
    const { data, error } = await supabase.from("posts").select("*")
    if (error) {
      postsResult = { status: "error", data: null, error: error.message }
    } else {
      postsResult = { status: "success", data: data, error: null }
    }
  } catch (e: any) {
    postsResult = { status: "error", data: null, error: e.message }
  }

  // Test 3: Table Schema (try to fetch first row to check columns)
  let schemaResult = { status: "unknown", columns: [] }
  try {
    const { data, error } = await supabase.from("posts").select("*").limit(1)
    if (!error && data && data.length > 0) {
      schemaResult = { status: "success", columns: Object.keys(data[0]) }
    } else if (error) {
      schemaResult = { status: "error", columns: [] }
    } else {
      schemaResult = { status: "empty-table", columns: [] }
    }
  } catch (e) {
    schemaResult = { status: "error", columns: [] }
  }

  return (
    <main style={{ padding: 40, fontFamily: "monospace" }}>
      <h1>🔍 Supabase Debug Page</h1>
      
      <div style={{ marginBottom: 30 }}>
        <h2>1️⃣ Environment Variables</h2>
        <pre style={{ background: "#f0f0f0", padding: 15, borderRadius: 5 }}>
          {JSON.stringify(envCheck, null, 2)}
        </pre>
      </div>

      <div style={{ marginBottom: 30 }}>
        <h2>2️⃣ Posts Table Query</h2>
        <pre style={{ background: "#f0f0f0", padding: 15, borderRadius: 5, color: postsResult.status === "error" ? "red" : "green" }}>
          {JSON.stringify(
            {
              status: postsResult.status,
              error: postsResult.error,
              rowCount: postsResult.data ? postsResult.data.length : 0,
              data: postsResult.data ? (postsResult.data.length > 0 ? postsResult.data : "TABLE_EMPTY") : null,
            },
            null,
            2
          )}
        </pre>
      </div>

      <div style={{ marginBottom: 30 }}>
        <h2>3️⃣ Table Schema (Columns)</h2>
        <pre style={{ background: "#f0f0f0", padding: 15, borderRadius: 5 }}>
          {JSON.stringify(schemaResult, null, 2)}
        </pre>
      </div>

      <div style={{ marginTop: 40, borderTop: "2px solid #ccc", paddingTop: 20 }}>
        <h2>📋 What to check next:</h2>
        <ul>
          <li>✓ Environment variables are loaded</li>
          <li>
            {postsResult.status === "success" && postsResult.data && postsResult.data.length > 0
              ? "✓ Posts table has data"
              : "✗ Posts table is EMPTY or UNREACHABLE"}
          </li>
          <li>
            Expected columns: <code>id, title, slug, category, content</code>
          </li>
          <li>
            Actual columns:{" "}
            <code>{schemaResult.columns.length > 0 ? schemaResult.columns.join(", ") : "NO DATA"}</code>
          </li>
        </ul>
      </div>
    </main>
  )
}
