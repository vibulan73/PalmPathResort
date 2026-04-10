'use client';

import { useEffect, useState, useRef } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { galleryApi } from '@/lib/api';
import type { GalleryImage } from '@/types';
import { Upload, Trash2, ImageIcon } from 'lucide-react';

export default function AdminGalleryPage() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [uploading, setUploading] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const load = () => galleryApi.getAll().then((r) => { if (Array.isArray(r.data?.data)) setImages(r.data.data); }).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    const file = fileRef.current?.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append('file', file);
    if (title) fd.append('title', title);
    if (category) fd.append('category', category);
    try {
      await galleryApi.upload(fd);
      setTitle(''); setCategory('');
      if (fileRef.current) fileRef.current.value = '';
      load();
    } catch { /* handled */ }
    finally { setUploading(false); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this image?')) return;
    await galleryApi.delete(id);
    load();
  };

  const COLORS = ['from-blue-700 to-blue-900', 'from-amber-700 to-amber-900', 'from-emerald-700 to-emerald-900', 'from-purple-700 to-purple-900'];

  return (
    <AdminLayout>
      <div className="mb-6"><h1 className="text-3xl font-serif text-[#1a1a2e]">Gallery</h1><p className="text-gray-500 text-sm mt-1">Upload and manage gallery images</p></div>

      {/* Upload form */}
      <div className="bg-white rounded-2xl luxury-shadow p-6 mb-6">
        <h2 className="font-semibold text-[#1a1a2e] mb-4 flex items-center gap-2"><Upload size={18} /> Upload Image</h2>
        <form onSubmit={handleUpload} className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-48">
            <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Image File</label>
            <input type="file" ref={fileRef} accept="image/*" required
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9A84C] file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:bg-[#C9A84C]/10 file:text-[#C9A84C] file:text-xs" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Image title"
              className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9A84C]" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9A84C]">
              <option value="">Select category</option>
              {['Rooms', 'Pool', 'Dining', 'Spa', 'Beach', 'Outdoors'].map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <button type="submit" disabled={uploading} className="btn-primary text-sm py-2.5 px-6 disabled:opacity-50">
            {uploading ? 'Uploading...' : 'Upload'}
          </button>
        </form>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((img, i) => (
          <div key={img.id} className={`relative rounded-xl overflow-hidden bg-gradient-to-br ${COLORS[i % COLORS.length]} h-40 group`}>
            {img.url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`http://localhost:8080${img.url}`} alt={img.altText || ''} className="w-full h-full object-cover" />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center"><ImageIcon size={32} className="text-white/20" /></div>
            )}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-200 flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
              <p className="text-white text-sm font-medium text-center px-2">{img.title}</p>
              {img.category && <span className="text-white/60 text-xs">{img.category}</span>}
              <button onClick={() => handleDelete(img.id)} className="mt-1 bg-red-500 text-white rounded-lg px-3 py-1.5 text-xs flex items-center gap-1 hover:bg-red-600">
                <Trash2 size={12} /> Delete
              </button>
            </div>
          </div>
        ))}
        {images.length === 0 && (
          <div className="col-span-4 text-center py-16 text-gray-400">
            <ImageIcon size={40} className="mx-auto mb-3 opacity-30" />
            No images uploaded yet
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
