"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import { DraggableBlogEditor, BlogElement } from "../../components/DraggableBlogEditor";

export default function AdminPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [elements, setElements] = useState<BlogElement[]>([]);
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
    const content = elements.map(el => ({ type: el.type, value: el.value }));
    if (editingId) {
      await supabase.from("posts").update({ title, content: JSON.stringify(content) }).eq("id", editingId);
    } else {
      await supabase.from("posts").insert([{ title, content: JSON.stringify(content) }]);
    }
    setTitle("");
    setElements([]);
    setEditingId(null);
    fetchPosts();
  }

  async function handleEdit(post: any) {
    setTitle(post.title);
    try {
      setElements(JSON.parse(post.content));
    } catch {
      setElements([]);
    }
    setEditingId(post.id);
  }

  async function handleDelete(id: string) {
    await supabase.from("posts").delete().eq("id", id);
    fetchPosts();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 pb-16">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-4xl font-extrabold text-center text-blue-900 mt-10 mb-10 tracking-tight drop-shadow">Admin Dashboard</h1>
        <form onSubmit={handleAddOrEdit} className="mb-12 bg-white/90 p-10 rounded-3xl shadow-xl max-w-2xl mx-auto flex flex-col gap-8 border border-blue-100">
          <h2 className="text-2xl font-bold mb-2 text-blue-900">{editingId ? "Edit Post" : "Add New Post"}</h2>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="w-full p-4 border-2 border-blue-200 rounded-xl text-lg focus:outline-none focus:border-blue-500 bg-blue-50"
            required
          />
          <DraggableBlogEditor elements={elements} setElements={setElements} />
          <div className="flex gap-3 justify-center">
            <button type="button" onClick={() => setElements([...elements, { id: Math.random().toString(), type: "text", value: "" }])} className="bg-blue-100 hover:bg-blue-200 text-blue-900 px-5 py-2 rounded-xl font-medium shadow">Add Text</button>
            <button type="button" onClick={() => setElements([...elements, { id: Math.random().toString(), type: "image", value: "" }])} className="bg-green-100 hover:bg-green-200 text-green-900 px-5 py-2 rounded-xl font-medium shadow">Add Image</button>
            <button type="button" onClick={() => setElements([...elements, { id: Math.random().toString(), type: "link", value: "" }])} className="bg-purple-100 hover:bg-purple-200 text-purple-900 px-5 py-2 rounded-xl font-medium shadow">Add Link</button>
          </div>
          <div className="flex gap-6 mt-6 justify-center">
            <button type="submit" className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-3 rounded-xl font-semibold shadow">
              {editingId ? "Update Post" : "Add Post"}
            </button>
            {editingId && (
              <button type="button" onClick={() => { setEditingId(null); setTitle(""); setElements([]); }} className="px-8 py-3 rounded-xl border border-blue-200 bg-blue-50 text-blue-900 font-semibold shadow">Cancel</button>
            )}
          </div>
        </form>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-6 text-blue-900">Blog Posts</h2>
          {posts.length === 0 ? <p className="text-center text-gray-500">No posts found.</p> : (
            <ul className="space-y-6">
              {posts.map(post => (
                <li key={post.id} className="bg-white/90 p-8 rounded-3xl shadow-xl flex flex-col gap-3 border border-blue-100">
                  <span className="font-bold text-xl text-blue-900">{post.title}</span>
                  <span className="text-gray-700 mb-2">{(() => {
                    try {
                      const arr = JSON.parse(post.content);
                      return arr.map((el: any, i: number) => el.type === "text" ? <span key={i}>{el.value.slice(0, 60)}...</span> : el.type === "image" ? <span key={i} className="inline-block bg-blue-50 text-blue-900 px-2 py-1 rounded">[Image]</span> : el.type === "link" ? <span key={i} className="inline-block bg-blue-50 text-blue-900 px-2 py-1 rounded">[Link]</span> : null);
                    } catch { return post.content?.slice(0, 100) + "..."; }
                  })()}</span>
                  <div className="flex gap-3 mt-2">
                    <button onClick={() => handleEdit(post)} className="bg-yellow-300 hover:bg-yellow-400 px-4 py-2 rounded-xl font-medium shadow">Edit</button>
                    <button onClick={() => handleDelete(post.id)} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-medium shadow">Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
