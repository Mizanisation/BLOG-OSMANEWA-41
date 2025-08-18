"use client";

import Image from "next/image";
import { HeroSection } from "../components/HeroSection";
import { Blog8 } from "../components/blog8";
import { supabase } from "../lib/supabaseClient";
import { useEffect, useState } from "react";

export default function Home() {

  const [featured, setFeatured] = useState<any>(null);
  const [posts, setPosts] = useState<any[]>([]);
  const [categories, setCategories] = useState([
    { name: "Business", image: "/next.svg" },
    { name: "Leadership", image: "/next.svg" },
    { name: "Activities", image: "/next.svg" }
  ]);

  useEffect(() => {
    async function fetchContent() {
      const { data: postsData } = await supabase.from("posts").select("*").order("created_at", { ascending: false });
      setPosts(postsData || []);
      setFeatured(postsData && postsData.length > 0 ? postsData[0] : null);
    }
    fetchContent();
  }, []);

  return (
  <div className="min-h-screen bg-[var(--primary-dark)] text-[var(--foreground)] font-sans flex flex-col items-center">
    {/* Hero Section */}
    <HeroSection
      title={featured ? featured.title : "Leadership in times of uncertainty"}
      subtitle={featured ? featured.content?.slice(0, 120) : "Let’s tackle the most trending topic nowadays: working from home and how it relates to one of the most sought-after skillset: leadership."}
      image={"/next.svg"}
      cta={{ label: "Read More", href: "#" }}
    />
  {/* Shadcn Blog8 Section */}
  <div className="w-full flex justify-center">
    <Blog8 />
  </div>

      {/* Horizontal Recent Posts */}
  <section className="bg-[var(--primary-dark)] py-6 px-8 flex gap-4 overflow-x-auto border-b w-full max-w-6xl mx-auto justify-center">
        {posts.slice(0, 5).map(post => (
            <div key={post.id} className="min-w-[220px] bg-[var(--primary-dark)] border border-[var(--secondary-green)] rounded shadow p-4 flex flex-col justify-between">
            <span className="bg-[var(--secondary-green)] text-white px-2 py-1 rounded-full text-xs font-semibold mb-2">{post.category || "News"}</span>
            <h3 className="font-bold text-lg mb-1">{post.title}</h3>
            <p className="text-sm text-gray-700 mb-2">{post.content?.slice(0, 60)}...</p>
            <span className="text-xs text-gray-500">{new Date(post.created_at).toLocaleDateString()}</span>
            <a href="#" className="text-[var(--secondary-green)] hover:underline text-xs mt-2">Read More</a>
          </div>
        ))}
      </section>

      {/* Featured Categories */}
  <section className="py-12 px-8 bg-[var(--primary-dark)] w-full max-w-6xl mx-auto text-center">
        <h2 className="text-2xl font-bold mb-6">Featured Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map(cat => (
            <div key={cat.name} className="bg-[var(--primary-dark)] border border-[var(--secondary-green)] rounded-lg shadow p-4 flex flex-col items-center">
              <Image src={cat.image} alt={cat.name} width={200} height={120} className="rounded mb-4 object-cover" />
              <span className="font-bold text-lg mb-2 text-[var(--secondary-green)]">{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Articles */}
  <section className="py-12 px-8 bg-[var(--primary-dark)] w-full max-w-6xl mx-auto text-center">
        <h2 className="text-2xl font-bold mb-6">Featured Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.slice(0, 4).map(post => (
            <div key={post.id} className="bg-[var(--primary-dark)] border border-[var(--secondary-green)] rounded-lg shadow p-6 flex flex-col justify-between">
              <h3 className="font-bold text-xl mb-2 text-[var(--secondary-green)]">{post.title}</h3>
              <p className="mb-4 text-gray-700">{post.content?.slice(0, 120)}...</p>
              <span className="text-xs text-gray-500 mb-2">{new Date(post.created_at).toLocaleDateString()}</span>
              <a href="#" className="text-[var(--secondary-green)] hover:underline">Read More</a>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
  <footer className="bg-[var(--primary-dark)] text-white py-12 mt-12 w-full flex justify-center">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center px-4">
          <div className="mb-4 md:mb-0 flex items-center gap-2">
            <Image src="/next.svg" alt="Logo" width={32} height={32} />
            <span className="font-bold text-lg">School Organization</span>
          </div>
          <div className="flex gap-6 mb-4 md:mb-0">
            <a href="#" className="hover:underline">Facebook</a>
            <a href="#" className="hover:underline">Twitter</a>
            <a href="#" className="hover:underline">Instagram</a>
          </div>
          <div className="flex flex-col gap-2">
            <a href="/" className="hover:underline">Home</a>
            <a href="/blog" className="hover:underline">Articles</a>
            <a href="/privacy" className="hover:underline">Privacy</a>
          </div>
        </div>
        <div className="text-center mt-6 text-xs">Brought to you with <span className="text-red-500">♥</span> by School Organization | This Blog is Creative Commons Licensed</div>
      </footer>
    </div>
  );
}
