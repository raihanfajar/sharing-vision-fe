# Post Article Dashboard

Frontend dashboard modern untuk manajemen artikel menggunakan Next.js.

## Tech Stack
- **Framework:** [Next.js 14/15/16](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/)
- **State Management & Data Fetching:** [TanStack Query v5](https://tanstack.com/query/latest)
- **Form Handling:** [React Hook Form](https://react-hook-form.com/)
- **Notifications:** [react-hot-toast](https://react-hot-toast.com/)
- **Icons:** [Lucide React](https://lucide.dev/)

## Struktur Fitur
- **All Posts:** Manajemen artikel dengan sistem tab (Published, Drafts, Trashed).
- **Add New Post:** Form pembuatan artikel dengan validasi client-side.
- **Edit Post:** Mengubah artikel yang sudah ada.
- **Preview:** Halaman publik untuk melihat daftar artikel yang sudah di-publish dengan sistem paginasi.
- **Article Detail:** Tampilan penuh konten artikel.

## Persiapan Environment
Aplikasi ini membutuhkan koneksi ke API backend. Salin file `.env.example` menjadi `.env.local` (ini sudah otomatis dibuatkan):

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

## Cara Menjalankan
1. Pastikan backend Go sudah berjalan di port 8080.
2. Install dependensi (jika belum):
   ```bash
   npm install
   ```
3. Jalankan server development:
   ```bash
   npm run dev
   ```
4. Buka [http://localhost:3000](http://localhost:3000) di browser.

## Catatan Perubahan Terbaru
- Ikon aksi (Edit/Delete) selalu terlihat untuk kemudahan akses.
- Menggunakan font sistem bawaan untuk performa yang lebih ringan.
- Base URL API sekarang dikelola melalui environment variable.
