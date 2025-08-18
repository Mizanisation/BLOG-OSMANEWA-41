"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function AdminPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    const { data } = await supabase.from("posts").select("*").order("created_at", { ascending: false });
    setPosts(data || []);
  }

  async function handleAddOrEdit(e: React.FormEvent) {
    e.preventDefault();
    if (editingId) {
      await supabase.from("posts").update({ title, content }).eq("id", editingId);
    } else {
      await supabase.from("posts").insert([{ title, content }]);
    }
    setTitle("");
    setContent("");
    setEditingId(null);
    fetchPosts();
  }

  async function handleEdit(post: any) {
    setTitle(post.title);
    setContent(post.content);
    setEditingId(post.id);
  }

  async function handleDelete(id: string) {
    await supabase.from("posts").delete().eq("id", id);
    fetchPosts();
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <form onSubmit={handleAddOrEdit} className="mb-8 bg-white p-6 rounded shadow max-w-xl">
        <h2 className="text-xl font-semibold mb-4">{editingId ? "Edit Post" : "Add New Post"}</h2>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
          required
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={e => setContent(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
          rows={5}
          required
        />
        <button type="submit" className="bg-blue-900 text-white px-4 py-2 rounded">
          {editingId ? "Update Post" : "Add Post"}
        </button>
        {editingId && (
          <button type="button" onClick={() => { setEditingId(null); setTitle(""); setContent(""); }} className="ml-4 px-4 py-2 rounded border">Cancel</button>
        )}
      </form>
      <div className="max-w-2xl">
        <h2 className="text-xl font-semibold mb-4">Blog Posts</h2>
        {posts.length === 0 ? <p>No posts found.</p> : (
          <ul>
            {posts.map(post => (
              <li key={post.id} className="bg-white p-4 mb-4 rounded shadow flex flex-col">
                <span className="font-bold text-lg">{post.title}</span>
                <span className="text-gray-700 mb-2">{post.content?.slice(0, 100)}...</span>
                <div>
                  <button onClick={() => handleEdit(post)} className="bg-yellow-400 px-3 py-1 rounded mr-2">Edit</button>
                  <button onClick={() => handleDelete(post.id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
