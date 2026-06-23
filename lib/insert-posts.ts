/**
 * Utility to insert posts via API
 * Can be used from anywhere: frontend, scripts, etc.
 */

export async function insertPostsViaAPI(posts: any[]) {
  try {
    const response = await fetch("/api/insert-posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ posts })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Failed to insert posts");
    }

    console.log("✅ Posts inserted:", result);
    return result;
  } catch (error: any) {
    console.error("❌ Error:", error.message);
    throw error;
  }
}

// Example usage:
// const posts = [
//   {
//     title: "...",
//     slug: "...",
//     category: "...",
//     content: "..."
//   }
// ];
// await insertPostsViaAPI(posts);
