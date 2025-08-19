# BLOG-OSMANEWA-41

## Panduan Edit & Pengembangan

Proyek ini dibangun dengan Next.js, Supabase, Tailwind CSS, dan struktur komponen shadcn. Berikut adalah panduan untuk mengedit dan mengembangkan proyek ini:

### Struktur Folder
- `src/components/ui/` : Tempat komponen UI (navbar, button, dsb). Simpan komponen baru di sini agar konsisten dengan standar shadcn.
- `src/app/` : Halaman utama dan routing aplikasi.
- `src/lib/` : Library dan helper (misal: Supabase client).

### Cara Menambah/Mengedit Komponen
1. Tambahkan file komponen di `src/components/ui/`.
2. Gunakan Tailwind CSS untuk styling.
3. Untuk komponen yang menggunakan React Hooks (misal: `useState`, `useEffect`), tambahkan baris `"use client";` di bagian atas file.
4. Import dan gunakan komponen di halaman yang diinginkan.

### Menambah Blog Post
Blog post dikelola melalui Supabase. Untuk menambah, edit, atau hapus post, gunakan dashboard admin atau langsung edit di Supabase.

### Menjalankan Proyek
1. Install dependencies:
	```bash
	npm install
	```
2. Jalankan server development:
	```bash
	npm run dev
	```
3. Buka di browser: `http://localhost:3000`

### Menambah Dependensi
Jika butuh library baru, install dengan:
```bash
npm install nama-library
```

### Tips
- Selalu simpan komponen UI di `/components/ui` agar mudah dikelola dan konsisten.
- Gunakan gambar dari Unsplash atau sumber bebas untuk ilustrasi.
- Ikuti standar penamaan dan struktur agar mudah kolaborasi.

---
Jika ada pertanyaan, silakan hubungi admin proyek atau cek dokumentasi Next.js dan Supabase.