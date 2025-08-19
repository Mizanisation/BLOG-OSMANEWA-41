"use client";
import Link from "next/link";
import { useState } from "react";

export function ZeusNavbar() {
  const [open, setOpen] = useState(false);
  return (
  <nav className="w-full bg-[var(--primary-dark)] shadow flex items-center px-8 py-3 relative z-50">
  <div className="flex items-center gap-2 flex-shrink-0">
        <span className="font-bold text-xl text-[var(--muted-green)] flex items-center gap-2">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="14" stroke="#6e776a" strokeWidth="3" /><text x="16" y="21" textAnchor="middle" fontSize="16" fill="#ede1ce" fontFamily="sans-serif">O</text></svg>
          OSIS <span className="text-[var(--cream)]">Matsanewa</span>
        </span>
      </div>
  <div className="hidden md:flex gap-8 items-center text-[var(--cream)] font-semibold text-lg absolute left-1/2 transform -translate-x-1/2">
        <Link href="/" className="hover:text-[var(--muted-green)] transition">Beranda</Link>
        <Link href="/about" className="hover:text-[var(--muted-green)] transition">Tentang Kami</Link>
        <Link href="/blog" className="hover:text-[var(--muted-green)] transition">Blog</Link>
      </div>
      {/* Mobile menu button */}
  <div className="md:hidden flex items-center ml-auto">
        <button onClick={() => setOpen(!open)} className="text-[var(--muted-green)] font-bold text-xl">☰</button>
      </div>
      {/* Mobile menu */}
      {open && (
        <div className="absolute top-full left-0 w-full bg-[var(--primary-dark)] shadow-lg rounded-b-xl p-6 flex flex-col gap-4 z-40">
          <Link href="/" className="text-[var(--cream)] hover:text-[var(--muted-green)] transition">Beranda</Link>
          <Link href="/about" className="text-[var(--cream)] hover:text-[var(--muted-green)] transition">Tentang Kami</Link>
          <Link href="/blog" className="text-[var(--cream)] hover:text-[var(--muted-green)] transition">Blog</Link>
        </div>
      )}
    </nav>
  );
}
