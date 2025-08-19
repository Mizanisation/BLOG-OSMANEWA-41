"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import Image from "next/image";

export default function BlogPage() {
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    async function fetchPosts() {
      const { data } = await supabase.from("posts").select("*").order("created_at", { ascending: false });
      setPosts(data || []);
    }
    fetchPosts();
  }, []);

  return (
    <div className="min-h-screen bg-[var(--background)] py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-6 text-[var(--foreground)]">Inside Design: Stories and interviews</h1>
        <p className="text-center text-lg text-[var(--muted-green)] mb-8">Subscribe to learn about new product features, the latest in technology, and updates.</p>
        <form className="flex justify-center gap-2 mb-12">
          <input type="email" placeholder="Enter your email" className="px-4 py-2 rounded-lg border border-[var(--muted-green)] bg-white text-gray-900 w-64" />
          <button type="submit" className="bg-[var(--muted-green)] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[var(--secondary-gray)] transition">Subscribe</button>
        </form>

        <h2 className="text-2xl font-bold mb-6 text-[var(--foreground)]">Recent blog posts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {posts.slice(0, 4).map(post => (
            <div key={post.id} className="bg-white rounded-2xl shadow p-6 flex flex-col gap-4">
              <Image src={post.image_url || "/article-default.jpg"} alt={post.title} width={600} height={320} className="rounded-xl object-cover mb-4" />
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-orange-600">{post.author || "Author"}</span>
                <span className="text-xs text-gray-500">{new Date(post.created_at).toLocaleDateString()}</span>
              </div>
              <h3 className="font-bold text-lg mb-1 text-gray-900 line-clamp-2">{post.title}</h3>
              <p className="text-sm text-gray-700 mb-2 line-clamp-2">{post.content?.slice(0, 100)}</p>
              <div className="flex gap-2 flex-wrap mb-2">
                {post.tags?.map((tag: string) => (
                  <span key={tag} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-medium">{tag}</span>
                ))}
              </div>
              <a href={`/blog/${post.id}`} className="text-blue-700 font-semibold hover:underline text-sm mt-2 flex items-center gap-1">Read More <span aria-hidden>→</span></a>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-6 text-[var(--foreground)]">All blog posts</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {posts.slice(4, 13).map(post => (
            <div key={post.id} className="bg-white rounded-2xl shadow p-6 flex flex-col gap-4">
              <Image src={post.image_url || "/article-default.jpg"} alt={post.title} width={400} height={200} className="rounded-xl object-cover mb-4" />
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-orange-600">{post.author || "Author"}</span>
                <span className="text-xs text-gray-500">{new Date(post.created_at).toLocaleDateString()}</span>
              </div>
              <h3 className="font-bold text-lg mb-1 text-gray-900 line-clamp-2">{post.title}</h3>
              <p className="text-sm text-gray-700 mb-2 line-clamp-2">{post.content?.slice(0, 100)}</p>
              <div className="flex gap-2 flex-wrap mb-2">
                {post.tags?.map((tag: string) => (
                  <span key={tag} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-medium">{tag}</span>
                ))}
              </div>
              <a href={`/blog/${post.id}`} className="text-blue-700 font-semibold hover:underline text-sm mt-2 flex items-center gap-1">Read More <span aria-hidden>→</span></a>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center gap-2 mb-12">
          <button className="px-4 py-2 rounded border border-[var(--muted-green)] bg-white text-[var(--muted-green)]">Previous</button>
          <span className="px-3 py-2 rounded bg-[var(--muted-green)] text-white font-bold">1</span>
          <button className="px-4 py-2 rounded border border-[var(--muted-green)] bg-white text-[var(--muted-green)]">Next</button>
        </div>
      </div>
    </div>
  );
}
