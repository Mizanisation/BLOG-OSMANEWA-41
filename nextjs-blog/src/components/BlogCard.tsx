import Image from "next/image";
import Link from "next/link";

export function BlogCard({ post }: { post: any }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 flex flex-col justify-between transition hover:shadow-xl">
      <Image src={post.image_url || "/article-default.jpg"} alt={post.title} width={400} height={200} className="rounded-xl mb-4 object-cover" />
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-semibold text-orange-600">{post.author || "Author"}</span>
        <span className="text-xs text-gray-500">{new Date(post.created_at).toLocaleDateString()}</span>
      </div>
      <h3 className="font-bold text-lg mb-1 text-gray-900 line-clamp-2">{post.title}</h3>
      <p className="text-sm text-gray-700 mb-2 line-clamp-2">{post.content?.slice(0, 100)}</p>
      <Link href={`/blog/${post.id}`} className="text-blue-700 font-semibold hover:underline text-sm mt-2 flex items-center gap-1">Read More <span aria-hidden>→</span></Link>
    </div>
  );
}
