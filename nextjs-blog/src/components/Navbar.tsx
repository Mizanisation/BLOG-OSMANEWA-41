import Link from "next/link";

export function Navbar() {
  return (
    <nav className="w-full bg-[var(--primary-dark)] text-[var(--foreground)] py-4 px-6 flex items-center justify-between border-b border-[var(--secondary-green)] shadow-lg sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <Link href="/" className="font-bold text-2xl text-[var(--secondary-green)] tracking-tight">School Blog</Link>
      </div>
      <div className="flex gap-8 text-lg">
        <Link href="/" className="hover:text-[var(--secondary-green)] transition-colors">Home</Link>
        <Link href="/blog" className="hover:text-[var(--secondary-green)] transition-colors">Blog</Link>
        <Link href="/about" className="hover:text-[var(--secondary-green)] transition-colors">About</Link>
        <Link href="/contact" className="hover:text-[var(--secondary-green)] transition-colors">Contact</Link>
      </div>
    </nav>
  );
}
