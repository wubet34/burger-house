import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllMenuItems } from '../../lib/menuService'
import { categories } from '../../data/content'
import { FaUtensils, FaPlus, FaEye, FaEyeSlash, FaBox, FaDownload, FaQrcode } from 'react-icons/fa'
import AdminLayout from '../../components/admin/AdminLayout'
import qrCode from '../../assets/qr-code.jpeg'

const AdminDashboard = () => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getAllMenuItems()
      .then(setItems)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const total = items.length
  const available = items.filter((i) => i.is_available).length
  const unavailable = total - available

  const byCategory = categories.map((cat) => ({
    ...cat,
    count: items.filter((i) => i.category === cat.key).length,
  }))

  const handleDownloadQR = () => {
    const link = document.createElement('a')
    link.href = qrCode
    link.download = 'burger-house-menu-qr.jpeg'
    link.click()
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-500 mt-1">Overview of your menu</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
            {error} — make sure Supabase is configured.
          </div>
        )}

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <StatCard
            icon={<FaBox className="text-2xl text-orange-500" />}
            label="Total Items"
            value={loading ? '—' : total}
            bg="bg-orange-50"
          />
          <StatCard
            icon={<FaEye className="text-2xl text-green-500" />}
            label="Available"
            value={loading ? '—' : available}
            bg="bg-green-50"
          />
          <StatCard
            icon={<FaEyeSlash className="text-2xl text-gray-400" />}
            label="Hidden"
            value={loading ? '—' : unavailable}
            bg="bg-gray-50"
          />
        </div>

        {/* Category breakdown */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-bold text-gray-700 mb-4">Items by Category</h2>
          <div className="divide-y">
            {byCategory.map((cat) => (
              <div key={cat.key} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{cat.icon}</span>
                  <span className="font-medium text-gray-700">{cat.key}</span>
                </div>
                <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-semibold">
                  {loading ? '—' : cat.count} items
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="flex flex-wrap gap-4">
          <Link
            to="/admin/products/new"
            className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold transition shadow"
          >
            <FaPlus /> Add New Product
          </Link>
          <Link
            to="/admin/products"
            className="flex items-center gap-2 border-2 border-orange-500 text-orange-500 hover:bg-orange-50 px-6 py-3 rounded-xl font-semibold transition"
          >
            <FaUtensils /> Manage Products
          </Link>
        </div>

        {/* QR Code */}
        <div className="bg-white rounded-2xl shadow p-6">
          <div className="flex items-center gap-3 mb-5">
            <FaQrcode className="text-2xl text-orange-500" />
            <h2 className="text-lg font-bold text-gray-700">Menu QR Code</h2>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <img
              src={qrCode}
              alt="Menu QR Code"
              className="w-48 h-48 object-contain rounded-xl border border-gray-100 shadow-sm"
            />
            <div>
              <p className="text-gray-600 mb-4">
                Share this QR code with customers so they can scan and view your full menu instantly.
              </p>
              <button
                onClick={handleDownloadQR}
                className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold transition shadow"
              >
                <FaDownload /> Download QR Code
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

const StatCard = ({ icon, label, value, bg }) => (
  <div className={`${bg} rounded-2xl p-6 flex items-center gap-4 shadow-sm`}>
    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
      {icon}
    </div>
    <div>
      <p className="text-sm text-gray-500 font-medium">{label}</p>
      <p className="text-3xl font-bold text-gray-800">{value}</p>
    </div>
  </div>
)

export default AdminDashboard
