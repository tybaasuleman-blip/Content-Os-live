import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(req: Request) {
  const { posts } = await req.json();

  if (!posts || !Array.isArray(posts)) {
    return Response.json({ error: "Invalid posts format" }, { status: 400 });
  }

  try {
    const { data, error } = await supabase.from("posts").insert(posts);

    if (error) {
      return Response.json({ error: error.message }, { status: 400 });
    }

    return Response.json({
      success: true,
      message: `Inserted ${posts.length} posts`,
      data
    });
  } catch (err: any) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
