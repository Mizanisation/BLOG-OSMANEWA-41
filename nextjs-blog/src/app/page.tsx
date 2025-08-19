"use client";

import Image from "next/image";
import { BlogCard } from "../components/BlogCard";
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
    <div className="min-h-screen bg-[var(--primary-dark)] text-[var(--foreground)] font-sans">

      {/* Navbar is handled globally */}

      {/* Hero + Featured Article */}
      <section className="w-full max-w-6xl mx-auto py-12 px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="flex flex-col gap-4 justify-center">
          <span className="bg-[var(--muted-green)] text-white px-3 py-1 rounded-full text-xs font-semibold w-fit">New! 8 min read</span>
          <h1 className="text-4xl md:text-5xl font-bold mb-2">{featured ? featured.title : "Unlocking Efficiency: The Power Of A Modern POS System"}</h1>
          <p className="text-lg text-[var(--cream)] mb-4">{featured ? featured.content?.slice(0, 120) : "In today's fast-paced business landscape, efficiency is key to success. From small local shops to large-scale enterprises, businesses are constantly seeking ways to streamline their operations and enhance customer experiences."}</p>
          <a href="#" className="text-[var(--muted-green)] font-semibold hover:underline">Read More →</a>
        </div>
        <div className="flex justify-center items-center">
          <Image src="/hero-pos.jpg" alt="POS System" width={480} height={320} className="rounded-lg object-cover shadow-lg" />
        </div>
      </section>

      {/* Recent Articles */}
      <section className="w-full max-w-6xl mx-auto py-8 px-4">
        <h2 className="text-2xl font-bold mb-6">Our Recent Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.slice(0, 3).map(post => (
              <BlogCard key={post.id} post={post} />
            ))}
        </div>
      </section>

      {/* Trending Articles */}
      <section className="w-full max-w-6xl mx-auto py-8 px-4">
        <h2 className="text-2xl font-bold mb-6">Trending Articles You Need To Read</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.slice(3, 7).map(post => (
              <BlogCard key={post.id} post={post} />
            ))}
        </div>
      </section>

      {/* Tips & Tricks Section */}
      <section className="w-full max-w-6xl mx-auto py-8 px-4">
        <h2 className="text-2xl font-bold mb-6">Insider Tips and Tricks for Maximum Efficiency</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-blue-600 text-white rounded-lg shadow p-6 flex flex-col justify-between">
            <h3 className="font-bold text-lg mb-2">Efficiency Enhancements</h3>
            <p className="mb-4">How to leverage automation features to eliminate manual tasks and save time.</p>
            <a href="#" className="underline">Read case study →</a>
          </div>
          <div className="bg-[var(--secondary-gray)] text-[var(--cream)] rounded-lg shadow p-6 flex flex-col justify-between">
            <h3 className="font-bold text-lg mb-2">Inventory Management</h3>
            <p className="mb-4">How to utilize reporting and analytics features to make data-driven decisions about inventory purchasing and replenishment.</p>
            <a href="#" className="underline text-[var(--muted-green)]">Read case study →</a>
          </div>
          <div className="bg-[var(--secondary-gray)] text-[var(--cream)] rounded-lg shadow p-6 flex flex-col justify-between">
            <h3 className="font-bold text-lg mb-2">Payment Processing</h3>
            <p className="mb-4">Best practices for ensuring secure and efficient payment processing with Tumbas POS system.</p>
            <a href="#" className="underline text-[var(--muted-green)]">Read case study →</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-[var(--secondary-gray)] text-[var(--cream)] py-12 mt-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4">
          <div>
            <h4 className="font-bold mb-2">Customers</h4>
            <ul className="space-y-1 text-sm">
              <li>Sign In</li>
              <li>System Status</li>
              <li>Refer a Restaurant</li>
              <li>Tumbas Central</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-2">Products</h4>
            <ul className="space-y-1 text-sm">
              <li>Point of Sale</li>
              <li>Software</li>
              <li>Hardware</li>
              <li>Integrations</li>
              <li>Product Policy</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-2">Resources</h4>
            <ul className="space-y-1 text-sm">
              <li>Blog</li>
              <li>Resource Center</li>
              <li>Podcast</li>
              <li>Webinar</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-2">Company</h4>
            <ul className="space-y-1 text-sm">
              <li>About Us</li>
              <li>News</li>
              <li>Community</li>
              <li>Careers</li>
              <li>Investors</li>
              <li>Licenses</li>
              <li>Leaderships</li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center mt-8 px-4">
          <div className="flex gap-4 text-sm">
            <span>Instagram</span>
            <span>Twitter</span>
            <span>Facebook</span>
            <span>LinkedIn</span>
          </div>
          <div className="text-xs mt-4 md:mt-0">Tumbas 2024, all Rights Reserved</div>
        </div>
      </footer>
    </div>
  );
}
