"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "../../lib/supabaseClient";
import Image from "next/image";

export default function BlogPostPage() {
  const { id } = useParams();
  const [post, setPost] = useState<any>(null);

  useEffect(() => {
    async function fetchPost() {
      if (!id) return;
      const { data } = await supabase.from("posts").select("*").eq("id", id).single();
      setPost(data);
    }
    fetchPost();
  }, [id]);

  if (!post) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center"><p>Loading...</p></div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 flex justify-center">
      <article className="max-w-2xl w-full bg-white rounded-lg shadow p-8">
        <div className="mb-6">
          <span className="block text-xs text-gray-400 mb-2">{new Date(post.created_at).toLocaleDateString()} • {new Date(post.created_at).toLocaleTimeString()}</span>
          <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">{post.title}</h1>
          <p className="text-lg text-gray-600 mb-6">{post.excerpt || post.content?.slice(0, 120)}</p>
          <div className="flex items-center gap-3 mb-6">
            <Image src={post.author_image || "/profile.svg"} alt={post.author || "Author"} width={40} height={40} className="rounded-full" />
            <span className="font-medium text-gray-800">{post.author || "Author"}</span>
            {/* Add more author info if available */}
          </div>
        </div>
        <div className="prose prose-lg max-w-none text-gray-900">
          {post.content}
        </div>
      </article>
    </div>
  );
}
