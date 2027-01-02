import React, { useState, useMemo } from 'react';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Copy,
  Eye,
  EyeOff,
  X,
  Check,
  Package,
  Filter,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

const emptyProduct = {
  name: '',
  sku: '',
  category: 'Watches',
  brand: 'DAWRAN',
  price: '',
  salePrice: '',
  costPrice: '',
  stock: 15,
  lowStockThreshold: 5,
  status: 'Published',
  shortDescription: '',
  description: '',
  image: '',
  featured: false,
  newArrival: false,
  bestSeller: false,
};

export default function AdminProducts() {
  const {
    products,
    categories,
    addProduct,
    updateProduct,
    deleteProduct,
    duplicateProduct,
  } = useAdmin();

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [stockFilter, setStockFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedIds, setSelectedIds] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyProduct);
  const [colors, setColors] = useState([]);
  const [newColor, setNewColor] = useState({ name: '', hex: '#103F35', image: '' });
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const filtered = useMemo(() => {
    let list = [...products];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name?.toLowerCase().includes(q) ||
          p.sku?.toLowerCase().includes(q) ||
          p.brand?.toLowerCase().includes(q)
      );
    }
    if (catFilter !== 'All') {
      list = list.filter((p) => p.category === catFilter);
    }
    if (statusFilter !== 'All') {
      list = list.filter((p) => (p.status || 'Published') === statusFilter);
    }
    if (stockFilter === 'In Stock') {
      list = list.filter((p) => (p.stock ?? 0) > (p.lowStockThreshold ?? 5));
    } else if (stockFilter === 'Low Stock') {
      list = list.filter(
        (p) => (p.stock ?? 0) > 0 && (p.stock ?? 0) <= (p.lowStockThreshold ?? 5)
      );
    } else if (stockFilter === 'Out of Stock') {
      list = list.filter((p) => (p.stock ?? 0) === 0);
    }

    if (sortBy === 'price-asc') list.sort((a, b) => (a.price || 0) - (b.price || 0));
    else if (sortBy === 'price-desc') list.sort((a, b) => (b.price || 0) - (a.price || 0));
    else if (sortBy === 'stock-asc') list.sort((a, b) => (a.stock || 0) - (b.stock || 0));
    else if (sortBy === 'name') list.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    return list;
  }, [products, search, catFilter, statusFilter, stockFilter, sortBy]);

  const openAdd = () => {
    setEditingId(null);
    setForm({
      ...emptyProduct,
      category: 'men',
      sku: `DWR-${Math.floor(1000 + Math.random() * 9000)}`,
    });
    setColors([]);
    setNewColor({ name: '', hex: '#103F35', image: '' });
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditingId(p.id);
    setForm({
      name: p.name || '',
      sku: p.sku || '',
      category: p.category || 'men',
      brand: p.brand || 'DAWRAN',
      price: p.price ?? '',
      salePrice: p.salePrice ?? '',
      costPrice: p.costPrice ?? '',
      stock: p.stock ?? 15,
      lowStockThreshold: p.lowStockThreshold ?? 5,
      status: p.status || 'Published',
      shortDescription: p.shortDescription || '',
      description: p.description || '',
      image: p.image || p.images?.[0] || '',
      featured: !!p.featured,
      newArrival: !!p.newArrival,
      bestSeller: !!p.bestSeller,
    });
    setColors(p.colors || []);
    setNewColor({ name: '', hex: '#103F35', image: '' });
    setModalOpen(true);
  };

  const handleImageUpload = (e, onDone) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onDone(reader.result);
    reader.readAsDataURL(file);
  };

  const addColorOption = () => {
    if (!newColor.name.trim()) return;
    setColors((prev) => [
      ...prev,
      {
        name: newColor.name.trim(),
        hex: newColor.hex,
        dialHex: newColor.hex,
        image: newColor.image || form.image || '/assets/logo.png',
      },
    ]);
    setNewColor({ name: '', hex: '#103F35', image: '' });
  };

  const handleSave = (e) => {
    e.preventDefault();
    const mainImg = form.image || colors[0]?.image || '/assets/logo.png';
    const allImages = [mainImg, ...colors.map((c) => c.image).filter(Boolean)].filter(
      (v, i, a) => a.indexOf(v) === i
    );
    const payload = {
      ...form,
      slug:
        form.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '') +
        '-' +
        Date.now().toString().slice(-4),
      price: Number(form.price) || 0,
      salePrice: form.salePrice ? Number(form.salePrice) : null,
      originalPrice: form.salePrice ? Number(form.price) || 0 : Number(form.price) || 0,
      costPrice: form.costPrice ? Number(form.costPrice) : null,
      stock: Number(form.stock) || 0,
      inStock: (Number(form.stock) || 0) > 0,
      lowStockThreshold: Number(form.lowStockThreshold) || 5,
      image: mainImg,
      images: allImages,
      colors,
      rating: 5.0,
      reviewCount: 1,
    };
    if (editingId) {
      updateProduct(editingId, payload);
    } else {
      addProduct(payload);
    }
    setModalOpen(false);
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filtered.length) setSelectedIds([]);
    else setSelectedIds(filtered.map((p) => p.id));
  };

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const bulkPublish = (status) => {
    selectedIds.forEach((id) => updateProduct(id, { status }));
    setSelectedIds([]);
  };

  const bulkDelete = () => {
    selectedIds.forEach((id) => deleteProduct(id));
    setSelectedIds([]);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#172522]">Products</h1>
          <p className="text-sm text-[#718078]">
            Manage your DAWRAN catalog ({products.length} total products)
          </p>
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#103F35] text-white text-sm font-semibold hover:bg-[#0B302A] transition shadow-sm"
        >
          <Plus className="w-4 h-4 text-[#D6A642]" />
          Add New Product
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-white rounded-2xl border border-[#E8EEEA] p-4 shadow-sm space-y-3">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#718078] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by product name, SKU, or brand..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#E8EEEA] bg-[#F4F7F5] text-sm text-[#172522] focus:outline-none focus:border-[#103F35]"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-[#E8EEEA] bg-white text-sm text-[#172522] focus:outline-none"
            >
              <option value="All">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-[#E8EEEA] bg-white text-sm text-[#172522] focus:outline-none"
            >
              <option value="All">All Status</option>
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>
            <select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-[#E8EEEA] bg-white text-sm text-[#172522] focus:outline-none"
            >
              <option value="All">All Stock</option>
              <option value="In Stock">In Stock</option>
              <option value="Low Stock">Low Stock</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 rounded-xl border border-[#E8EEEA] bg-white text-sm text-[#172522] focus:outline-none"
            >
              <option value="newest">Sort: Default</option>
              <option value="name">Name (A-Z)</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="stock-asc">Stock: Low to High</option>
            </select>
          </div>
        </div>

        {selectedIds.length > 0 && (
          <div className="flex items-center justify-between bg-[#F6E8C8]/50 border border-[#D6A642]/30 rounded-xl px-4 py-2">
            <span className="text-xs font-semibold text-[#172522]">
              {selectedIds.length} product(s) selected
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => bulkPublish('Published')}
                className="px-3 py-1 rounded-lg bg-[#103F35] text-white text-xs font-medium"
              >
                Publish
              </button>
              <button
                onClick={() => bulkPublish('Draft')}
                className="px-3 py-1 rounded-lg bg-white border border-[#E8EEEA] text-xs font-medium text-[#172522]"
              >
                Set Draft
              </button>
              <button
                onClick={bulkDelete}
                className="px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl border border-[#E8EEEA] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F4F7F5] border-b border-[#E8EEEA] text-[11px] font-semibold uppercase tracking-wider text-[#718078]">
                <th className="py-3.5 px-4 w-10">
                  <input
                    type="checkbox"
                    checked={filtered.length > 0 && selectedIds.length === filtered.length}
                    onChange={toggleSelectAll}
                    className="rounded border-[#E8EEEA]"
                  />
                </th>
                <th className="py-3.5 px-3">Product</th>
                <th className="py-3.5 px-3">SKU</th>
                <th className="py-3.5 px-3">Category</th>
                <th className="py-3.5 px-3">Price</th>
                <th className="py-3.5 px-3">Stock</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8EEEA] text-sm">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-[#718078]">
                    <Package className="w-8 h-8 mx-auto mb-2 opacity-40" />
                    No products match your filters.
                  </td>
                </tr>
              ) : (
                filtered.map((p) => {
                  const stock = p.stock ?? 0;
                  const threshold = p.lowStockThreshold ?? 5;
                  return (
                    <tr key={p.id} className="hover:bg-[#F4F7F5]/60 transition-colors">
                      <td className="py-3 px-4">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(p.id)}
                          onChange={() => toggleSelect(p.id)}
                          className="rounded border-[#E8EEEA]"
                        />
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.image || p.images?.[0] || p.colors?.[0]?.image || '/assets/logo.png'}
                            alt={p.name}
                            className="w-11 h-11 rounded-xl object-contain bg-[#F4F7F5] border border-[#E8EEEA] p-1 shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-semibold text-[#172522] truncate max-w-[220px]">
                              {p.name}
                            </p>
                            <p className="text-xs text-[#718078]">{p.brand || 'DAWRAN'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-xs font-mono text-[#718078]">
                        {p.sku || `DWR-${p.id}`}
                      </td>
                      <td className="py-3 px-3">
                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#F4F7F5] text-[#172522]">
                          {p.category || 'Watches'}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <div className="font-semibold text-[#172522]">
                          PKR {(p.salePrice || p.price || 0).toLocaleString()}
                        </div>
                        {p.salePrice && p.salePrice < p.price && (
                          <div className="text-[11px] text-[#718078] line-through">
                            PKR {p.price.toLocaleString()}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                            stock === 0
                              ? 'bg-red-50 text-red-700'
                              : stock <= threshold
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-emerald-50 text-emerald-700'
                          }`}
                        >
                          {stock === 0 ? 'Out of Stock' : `${stock} in stock`}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <button
                          onClick={() =>
                            updateProduct(p.id, {
                              status: p.status === 'Draft' ? 'Published' : 'Draft',
                            })
                          }
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                            p.status === 'Draft'
                              ? 'bg-gray-100 text-gray-600'
                              : 'bg-[#F6E8C8] text-[#103F35]'
                          }`}
                        >
                          {p.status === 'Draft' ? (
                            <EyeOff className="w-3 h-3" />
                          ) : (
                            <Eye className="w-3 h-3" />
                          )}
                          {p.status || 'Published'}
                        </button>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            onClick={() => openEdit(p)}
                            title="Edit"
                            className="p-2 rounded-lg text-[#718078] hover:text-[#103F35] hover:bg-[#F4F7F5]"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => duplicateProduct(p.id)}
                            title="Duplicate"
                            className="p-2 rounded-lg text-[#718078] hover:text-[#103F35] hover:bg-[#F4F7F5]"
                          >
                            <Copy className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(p)}
                            title="Delete"
                            className="p-2 rounded-lg text-[#718078] hover:text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl border border-[#E8EEEA] w-full max-w-2xl shadow-xl my-8">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8EEEA]">
              <h2 className="text-lg font-bold text-[#172522]">
                {editingId ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-[#718078] hover:bg-[#F4F7F5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#172522] mb-1">
                    Product Name *
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm focus:outline-none focus:border-[#103F35]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#172522] mb-1">SKU *</label>
                  <input
                    required
                    value={form.sku}
                    onChange={(e) => setForm({ ...form, sku: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm font-mono focus:outline-none focus:border-[#103F35]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#172522] mb-1">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm focus:outline-none focus:border-[#103F35]"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#172522] mb-1">Brand</label>
                  <input
                    value={form.brand}
                    onChange={(e) => setForm({ ...form, brand: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm focus:outline-none focus:border-[#103F35]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#172522] mb-1">
                    Regular Price (PKR) *
                  </label>
                  <input
                    type="number"
                    required
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm focus:outline-none focus:border-[#103F35]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#172522] mb-1">
                    Sale Price (PKR)
                  </label>
                  <input
                    type="number"
                    value={form.salePrice}
                    onChange={(e) => setForm({ ...form, salePrice: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm focus:outline-none focus:border-[#103F35]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#172522] mb-1">
                    Stock Quantity
                  </label>
                  <input
                    type="number"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm focus:outline-none focus:border-[#103F35]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#172522] mb-1">Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm focus:outline-none focus:border-[#103F35]"
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#172522] mb-1">
                  Main Product Image (URL or Upload)
                </label>
                <div className="flex gap-2">
                  <input
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    placeholder="/images/watches/... or upload"
                    className="flex-1 px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm focus:outline-none focus:border-[#103F35]"
                  />
                  <label className="px-3.5 py-2 rounded-xl bg-[#F4F7F5] border border-[#E8EEEA] text-xs font-semibold text-[#103F35] cursor-pointer hover:bg-[#E8EEEA]">
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, (url) => setForm({ ...form, image: url }))}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Color Options Builder */}
              <div className="bg-[#F4F7F5] rounded-xl p-4 space-y-3">
                <label className="block text-xs font-bold text-[#172522]">
                  Color Options &amp; Variant Images
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 items-center">
                  <input
                    value={newColor.name}
                    onChange={(e) => setNewColor({ ...newColor, name: e.target.value })}
                    placeholder="Color name (e.g. Emerald)"
                    className="sm:col-span-2 px-3 py-1.5 rounded-lg border border-[#E8EEEA] bg-white text-xs"
                  />
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={newColor.hex}
                      onChange={(e) => setNewColor({ ...newColor, hex: e.target.value })}
                      className="w-8 h-8 rounded cursor-pointer border-0"
                    />
                    <label className="flex-1 text-center px-2 py-1.5 rounded-lg bg-white border border-[#E8EEEA] text-[11px] font-semibold cursor-pointer">
                      {newColor.image ? 'Img ✓' : 'Img'}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleImageUpload(e, (url) => setNewColor({ ...newColor, image: url }))
                        }
                        className="hidden"
                      />
                    </label>
                  </div>
                  <button
                    type="button"
                    onClick={addColorOption}
                    className="px-3 py-1.5 rounded-lg bg-[#103F35] text-white text-xs font-semibold"
                  >
                    + Add Color
                  </button>
                </div>

                {colors.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {colors.map((c, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#E8EEEA] text-xs"
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-black/10"
                          style={{ backgroundColor: c.hex }}
                        />
                        {c.name}
                        <button
                          type="button"
                          onClick={() => setColors((prev) => prev.filter((_, i) => i !== idx))}
                          className="text-red-500 ml-1 font-bold"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#172522] mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E8EEEA] text-sm focus:outline-none focus:border-[#103F35]"
                />
              </div>

              <div className="flex flex-wrap gap-4 pt-1">
                <label className="inline-flex items-center gap-2 text-xs font-medium text-[#172522]">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  />
                  Featured Product
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-medium text-[#172522]">
                  <input
                    type="checkbox"
                    checked={form.newArrival}
                    onChange={(e) => setForm({ ...form, newArrival: e.target.checked })}
                  />
                  New Arrival
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-medium text-[#172522]">
                  <input
                    type="checkbox"
                    checked={form.bestSeller}
                    onChange={(e) => setForm({ ...form, bestSeller: e.target.checked })}
                  />
                  Best Seller
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#E8EEEA]">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#E8EEEA] text-sm font-medium text-[#172522]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#103F35] text-white text-sm font-semibold hover:bg-[#0B302A]"
                >
                  <Check className="w-4 h-4 text-[#D6A642]" />
                  {editingId ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#E8EEEA] max-w-sm w-full p-6 shadow-xl">
            <h3 className="text-base font-bold text-[#172522]">Delete Product?</h3>
            <p className="text-sm text-[#718078] mt-1">
              Are you sure you want to delete <strong>{deleteConfirm.name}</strong>? This action
              cannot be undone.
            </p>
            <div className="flex justify-end gap-2 mt-5">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 rounded-xl border border-[#E8EEEA] text-sm font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteProduct(deleteConfirm.id);
                  setDeleteConfirm(null);
                }}
                className="px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-semibold"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
