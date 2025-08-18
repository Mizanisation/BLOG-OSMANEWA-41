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
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <h1 className="text-4xl font-bold text-center mb-10 text-green-900">Kumpulan Blog</h1>
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {posts.length === 0 ? (
          <p className="col-span-2 text-center">Belum ada postingan blog.</p>
        ) : (
          posts.map(post => (
            <div key={post.id} className="bg-white rounded-lg shadow p-6 flex flex-col justify-between">
              {/* Optional: If you have images, display here */}
              {/* <Image src={post.image_url} alt={post.title} width={400} height={200} className="rounded mb-4" /> */}
              <h2 className="font-bold text-xl mb-2 text-green-900">{post.title}</h2>
              <p className="mb-4 text-gray-700">{post.content?.slice(0, 120)}...</p>
              <span className="text-xs text-gray-500 mb-2">{new Date(post.created_at).toLocaleDateString()}</span>
              {/* Optional: Link to full post page */}
              {/* <a href={`/blog/${post.id}`} className="text-blue-700 hover:underline">Baca Selengkapnya</a> */}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
