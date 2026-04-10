'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { roomsApi } from '@/lib/api';
import type { Room } from '@/types';
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';

const ROOM_TYPES = ['STANDARD', 'DELUXE', 'FAMILY', 'SUITE', 'PRESIDENTIAL', 'VILLA'];

const defaultRoom = { name: '', type: 'STANDARD', pricePerNight: 0, description: '', capacity: 2, bedrooms: 1, bathrooms: 1, sizeInSqft: 0, available: true, amenities: [] as string[], images: [] as string[] };

export default function AdminRoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(defaultRoom);
  const [editId, setEditId] = useState<number | null>(null);
  const [amenityInput, setAmenityInput] = useState('');

  useEffect(() => {
    loadRooms();
  }, []);

  const loadRooms = () => {
    roomsApi.getAll()
      .then((res) => { if (Array.isArray(res.data?.data)) setRooms(res.data.data); })
      .catch(() => {});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editId) {
        await roomsApi.update(editId, form);
      } else {
        await roomsApi.create(form);
      }
      setShowForm(false); setEditId(null); setForm(defaultRoom);
      loadRooms();
    } catch { /* handled */ }
  };

  const handleEdit = (room: Room) => {
    setForm({ name: room.name, type: room.type, pricePerNight: room.pricePerNight, description: room.description, capacity: room.capacity, bedrooms: room.bedrooms, bathrooms: room.bathrooms, sizeInSqft: room.sizeInSqft, available: room.available, amenities: room.amenities || [], images: room.images || [] });
    setEditId(room.id);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this room?')) return;
    await roomsApi.delete(id);
    loadRooms();
  };

  const handleToggle = async (id: number) => {
    await roomsApi.toggleAvailability(id);
    loadRooms();
  };

  const addAmenity = () => {
    if (amenityInput.trim()) {
      setForm({ ...form, amenities: [...form.amenities, amenityInput.trim()] });
      setAmenityInput('');
    }
  };

  return (
    <AdminLayout>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif text-[#1a1a2e]">Rooms</h1>
          <p className="text-gray-500 text-sm mt-1">Manage room inventory</p>
        </div>
        <button onClick={() => { setShowForm(true); setEditId(null); setForm(defaultRoom); }}
          className="btn-primary flex items-center gap-2 text-sm py-2.5">
          <Plus size={16} /> Add Room
        </button>
      </div>

      {/* Form modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-xl font-serif text-[#1a1a2e]">{editId ? 'Edit' : 'Add'} Room</h2>
              <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Room Name</label>
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9A84C]" />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Type</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as Room['type'] })}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9A84C]">
                    {ROOM_TYPES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Price/Night ($)</label>
                  <input type="number" required value={form.pricePerNight} onChange={(e) => setForm({ ...form, pricePerNight: Number(e.target.value) })}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9A84C]" />
                </div>
                <div><label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Capacity</label>
                  <input type="number" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9A84C]" /></div>
                <div><label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Bedrooms</label>
                  <input type="number" value={form.bedrooms} onChange={(e) => setForm({ ...form, bedrooms: Number(e.target.value) })}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9A84C]" /></div>
                <div><label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Bathrooms</label>
                  <input type="number" value={form.bathrooms} onChange={(e) => setForm({ ...form, bathrooms: Number(e.target.value) })}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9A84C]" /></div>
                <div><label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Size (sqft)</label>
                  <input type="number" value={form.sizeInSqft} onChange={(e) => setForm({ ...form, sizeInSqft: Number(e.target.value) })}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9A84C]" /></div>
                <div className="col-span-2">
                  <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Description</label>
                  <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#C9A84C] resize-none" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs text-gray-500 uppercase tracking-wider mb-1.5">Amenities</label>
                  <div className="flex gap-2 mb-2">
                    <input value={amenityInput} onChange={(e) => setAmenityInput(e.target.value)} placeholder="Add amenity..."
                      className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#C9A84C]"
                      onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addAmenity())} />
                    <button type="button" onClick={addAmenity} className="btn-primary text-xs px-4 py-2">Add</button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {form.amenities.map((a, i) => (
                      <span key={i} className="bg-[#C9A84C]/10 text-[#C9A84C] text-xs px-2 py-1 rounded flex items-center gap-1">
                        {a} <button type="button" onClick={() => setForm({ ...form, amenities: form.amenities.filter((_, idx) => idx !== i) })} className="hover:text-red-500">✕</button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="btn-primary flex-1 py-3">
                  {editId ? 'Update Room' : 'Create Room'}
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="btn-outline flex-1 py-3">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-2xl luxury-shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {['Name', 'Type', 'Price/Night', 'Capacity', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {rooms.map((room) => (
                <tr key={room.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3 font-medium text-[#1a1a2e] text-sm">{room.name}</td>
                  <td className="px-5 py-3 text-xs"><span className="bg-gray-100 text-gray-600 px-2 py-1 rounded">{room.type}</span></td>
                  <td className="px-5 py-3 font-semibold text-[#C9A84C] text-sm">${room.pricePerNight}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{room.capacity} guests</td>
                  <td className="px-5 py-3">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${room.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                      {room.available ? 'Available' : 'Unavailable'}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(room)} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"><Pencil size={15} /></button>
                      <button onClick={() => handleToggle(room.id)} className={`p-1.5 rounded-lg transition-colors ${room.available ? 'text-amber-500 hover:bg-amber-50' : 'text-green-500 hover:bg-green-50'}`}>
                        {room.available ? <ToggleRight size={15} /> : <ToggleLeft size={15} />}
                      </button>
                      <button onClick={() => handleDelete(room.id)} className="p-1.5 text-red-400 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {rooms.length === 0 && (
                <tr><td colSpan={6} className="text-center py-12 text-gray-400">No rooms found. Add your first room.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
