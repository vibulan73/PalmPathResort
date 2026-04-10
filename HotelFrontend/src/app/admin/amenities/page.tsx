'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { amenitiesApi } from '@/lib/api';
import type { Amenity } from '@/types';
import { Plus, Pencil, Trash2 } from 'lucide-react';

const defaultForm = { name: '', icon: '', category: '', description: '', active: true };

export default function AdminAmenitiesPage() {
  const [items, setItems] = useState<Amenity[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(defaultForm);
  const [editId, setEditId] = useState<number | null>(null);

  const load = () => amenitiesApi.getAll().then((r) => { if (Array.isArray(r.data?.data)) setItems(r.data.data); }).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editId) await amenitiesApi.update(editId, form); else await amenitiesApi.create(form);
    setShowForm(false); setEditId(null); setForm(defaultForm); load();
  };

  return (
    <AdminLayout>
      <div className="mb-6 flex items-center justify-between">
        <div><h1 className="text-3xl font-serif text-[#1a1a2e]">Amenities</h1><p className="text-gray-500 text-sm mt-1">Manage amenity listings</p></div>
        <button onClick={() => { setShowForm(true); setEditId(null); setForm(defaultForm); }} className="btn-primary flex items-center gap-2 text-sm py-2.5"><Plus size={16} /> Add Amenity</button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg">
            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-xl font-serif text-[#1a1a2e]">{editId ? 'Edit' : 'Add'} Amenity</h2>
              <button onClick={() => setShowForm(false)} className="text-gray-400 text-xl">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div><label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Name</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9A84C]" /></div>
              <div><label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Icon (emoji)</label>
                <input value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} placeholder="🏊"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9A84C]" /></div>
              <div><label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Category</label>
                <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="e.g. Recreation"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9A84C]" /></div>
              <div><label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Description</label>
                <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9A84C] resize-none" /></div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="btn-primary flex-1 py-3">{editId ? 'Update' : 'Create'}</button>
                <button type="button" onClick={() => setShowForm(false)} className="btn-outline flex-1 py-3">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl luxury-shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>{['Icon', 'Name', 'Category', 'Status', 'Actions'].map((h) => (
              <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
            ))}</tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-5 py-3 text-2xl">{item.icon}</td>
                <td className="px-5 py-3 font-medium text-[#1a1a2e] text-sm">{item.name}</td>
                <td className="px-5 py-3 text-sm text-gray-500">{item.category}</td>
                <td className="px-5 py-3"><span className={`text-xs px-2.5 py-1 rounded-full ${item.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{item.active ? 'Active' : 'Inactive'}</span></td>
                <td className="px-5 py-3 flex gap-2">
                  <button onClick={() => { setForm({ name: item.name, icon: item.icon || '', category: item.category, description: item.description || '', active: item.active }); setEditId(item.id); setShowForm(true); }} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg"><Pencil size={15} /></button>
                  <button onClick={async () => { if (confirm('Delete?')) { await amenitiesApi.delete(item.id); load(); } }} className="p-1.5 text-red-400 hover:bg-red-50 rounded-lg"><Trash2 size={15} /></button>
                </td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan={5} className="text-center py-12 text-gray-400">No amenities found</td></tr>}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
