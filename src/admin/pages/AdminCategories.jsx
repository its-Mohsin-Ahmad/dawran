import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Check, X, Layers } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function AdminCategories() {
  const { categories, setCategories, products, logActivity } = useAdmin();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: '',
    slug: '',
    description: '',
    active: true,
    order: 1,
  });

  const openAdd = () => {
    setEditing(null);
    setForm({
      name: '',
      slug: '',
      description: '',
      active: true,
      order: categories.length + 1,
    });
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditing(cat.id);
    setForm({
      name: cat.name,
      slug: cat.slug,
      description: cat.description || '',
      active: cat.active !== false,
      order: cat.order || 1,
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const slug =
      form.slug.trim() || form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    if (editing) {
      setCategories((prev) =>
        prev.map((c) => (c.id === editing ? { ...c, ...form, slug } : c))
      );
      logActivity(`Updated category: ${form.name}`, 'category');
    } else {
      setCategories((prev) => [
        ...prev,
        { id: `cat-${Date.now()}`, ...form, slug },
      ]);
      logActivity(`Created category: ${form.name}`, 'category');
    }
    setModalOpen(false);
  };

  const toggleActive = (id) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c))
    );
  };

  const handleDelete = (id, name) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    logActivity(`Deleted category: ${name}`, 'category');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#172522]">Categories</h1>
          <p className="text-sm text-[#718078]">
            Organize your DAWRAN store collections and display order
          </p>
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#103F35] text-white text-sm font-semibold hover:bg-[#0B302A] transition"
        >
          <Plus className="w-4 h-4 text-[#D6A642]" />
          Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {categories
          .slice()
          .sort((a, b) => (a.order || 0) - (b.order || 0))
          .map((cat) => {
            const count = products.filter(
              (p) => (p.category || 'Watches').toLowerCase() === cat.name.toLowerCase()
            ).length;
            return (
              <div
                key={cat.id}
                className="bg-white rounded-2xl border border-[#E8EEEA] p-5 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="w-10 h-10 rounded-xl bg-[#F4F7F5] flex items-center justify-center text-[#103F35]">
                      <Layers className="w-5 h-5" />
                    </div>
                    <button
                      onClick={() => toggleActive(cat.id)}
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        cat.active !== false
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {cat.active !== false ? 'Active' : 'Inactive'}
                    </button>
                  </div>
                  <h3 className="text-base font-bold text-[#172522] mt-3">{cat.name}</h3>
                  <p className="text-xs text-[#718078] mt-1 line-clamp-2">
                    {cat.description || `Luxury ${cat.name} collection`}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#E8EEEA]">
                  <span className="text-xs font-semibold text-[#103F35]">
                    {count} Products
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEdit(cat)}
                      className="p-1.5 rounded-lg text-[#718078] hover:text-[#103F35] hover:bg-[#F4F7F5]"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(cat.id, cat.name)}
                      className="p-1.5 rounded-lg text-[#718078] hover:text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#E8EEEA] max-w-md w-full shadow-xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8EEEA]">
              <h2 className="text-lg font-bold text-[#172522]">
                {editing ? 'Edit Category' : 'Add Category'}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-[#718078] hover:bg-[#F4F7F5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#172522] mb-1">
                  Category Name *
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm focus:outline-none focus:border-[#103F35]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#172522] mb-1">Slug</label>
                <input
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  placeholder="auto-generated"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm focus:outline-none focus:border-[#103F35]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#172522] mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm focus:outline-none focus:border-[#103F35]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#172522] mb-1">
                  Display Order
                </label>
                <input
                  type="number"
                  value={form.order}
                  onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm focus:outline-none focus:border-[#103F35]"
                />
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-[#E8EEEA]">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#E8EEEA] text-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#103F35] text-white text-sm font-semibold"
                >
                  <Check className="w-4 h-4 text-[#D6A642]" />
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
