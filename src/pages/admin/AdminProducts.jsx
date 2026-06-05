import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllMenuItems, deleteMenuItem, updateMenuItem } from '../../lib/menuService'
import { categories } from '../../data/content'
import AdminLayout from '../../components/admin/AdminLayout'
import {
  FaPlus, FaEdit, FaTrash, FaEye, FaEyeSlash, FaSearch,
} from 'react-icons/fa'
import toast from 'react-hot-toast'

const AdminProducts = () => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterCat, setFilterCat] = useState('All')
  const [deletingId, setDeletingId] = useState(null)
  const [togglingId, setTogglingId] = useState(null)

  const load = () => {
    setLoading(true)
    getAllMenuItems()
      .then(setItems)
      .catch((e) => toast.error(e.message))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const filtered = items.filter((item) => {
    const matchCat = filterCat === 'All' || item.category === filterCat
    const matchSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description?.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${item.name}"? This cannot be undone.`)) return
    setDeletingId(item.id)
    try {
      await deleteMenuItem(item.id)
      toast.success(`"${item.name}" deleted`)
      setItems((prev) => prev.filter((i) => i.id !== item.id))
    } catch (e) {
      toast.error(e.message)
    } finally {
      setDeletingId(null)
    }
  }

  const handleToggleAvailable = async (item) => {
    setTogglingId(item.id)
    try {
      const updated = await updateMenuItem(item.id, { is_available: !item.is_available })
      setItems((prev) => prev.map((i) => (i.id === item.id ? updated : i)))
      toast.success(`"${item.name}" is now ${updated.is_available ? 'visible' : 'hidden'}`)
    } catch (e) {
      toast.error(e.message)
    } finally {
      setTogglingId(null)
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Products</h1>
            <p className="text-gray-500 mt-1">{items.length} total items</p>
          </div>
          <Link
            to="/admin/products/new"
            className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl font-semibold transition shadow"
          >
            <FaPlus /> Add Product
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-400 transition bg-white"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {['All', ...categories.map((c) => c.key)].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCat(cat)}
                className={`px-4 py-2 rounded-xl font-medium transition text-sm
                  ${filterCat === cat
                    ? 'bg-orange-500 text-white shadow'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-orange-300'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <svg className="animate-spin h-8 w-8 text-orange-500" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <FaSearch className="text-4xl mx-auto mb-3" />
              <p className="font-medium">No products found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="text-left px-6 py-3 font-semibold text-gray-600">Product</th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-600">Category</th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-600">Price</th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
                    <th className="text-right px-6 py-3 font-semibold text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.image || 'https://via.placeholder.com/48'}
                            alt={item.name}
                            className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
                          />
                          <div>
                            <p className="font-semibold text-gray-800">{item.name}</p>
                            <p className="text-gray-400 text-xs line-clamp-1 max-w-xs">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold">
                          {item.category}
                        </span>
                      </td>
                      <td className="px-4 py-4 font-semibold text-gray-700">
                        {item.price} ብር
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold
                            ${item.is_available
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-500'
                            }`}
                        >
                          {item.is_available ? 'Visible' : 'Hidden'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          {/* Toggle visibility */}
                          <button
                            onClick={() => handleToggleAvailable(item)}
                            disabled={togglingId === item.id}
                            title={item.is_available ? 'Hide' : 'Show'}
                            className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition"
                          >
                            {item.is_available ? <FaEyeSlash /> : <FaEye />}
                          </button>
                          {/* Edit */}
                          <Link
                            to={`/admin/products/edit/${item.id}`}
                            className="p-2 rounded-lg hover:bg-orange-50 text-orange-500 hover:text-orange-600 transition"
                            title="Edit"
                          >
                            <FaEdit />
                          </Link>
                          {/* Delete */}
                          <button
                            onClick={() => handleDelete(item)}
                            disabled={deletingId === item.id}
                            title="Delete"
                            className="p-2 rounded-lg hover:bg-red-50 text-red-400 hover:text-red-600 transition"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}

export default AdminProducts
