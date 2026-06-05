import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  getAllMenuItems,
  createMenuItem,
  updateMenuItem,
  uploadMenuImage,
} from '../../lib/menuService'
import { categories } from '../../data/content'
import AdminLayout from '../../components/admin/AdminLayout'
import { FaUpload, FaArrowLeft, FaSave } from 'react-icons/fa'
import toast from 'react-hot-toast'

const EMPTY_FORM = {
  name: '',
  description: '',
  price: '',
  category: 'Burgers',
  image: '',
  is_available: true,
  is_featured: false,
}

const ProductForm = () => {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()

  const [form, setForm] = useState(EMPTY_FORM)
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState('')
  const [loading, setLoading] = useState(false)
  const [fetchLoading, setFetchLoading] = useState(isEdit)

  // Load existing item for edit
  useEffect(() => {
    if (!isEdit) return
    getAllMenuItems()
      .then((items) => {
        const item = items.find((i) => String(i.id) === String(id))
        if (!item) {
          toast.error('Product not found')
          navigate('/admin/products')
          return
        }
        setForm({
          name: item.name || '',
          description: item.description || '',
          price: item.price ?? '',
          category: item.category || 'Burgers',
          image: item.image || '',
          is_available: item.is_available ?? true,
          is_featured: item.is_featured ?? false,
        })
        setImagePreview(item.image || '')
      })
      .catch((e) => toast.error(e.message))
      .finally(() => setFetchLoading(false))
  }, [id, isEdit, navigate])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim()) return toast.error('Name is required')
    if (!form.price || isNaN(Number(form.price))) return toast.error('Valid price is required')
    if (!form.category) return toast.error('Category is required')

    setLoading(true)
    try {
      let imageUrl = form.image

      // Upload new image if selected
      if (imageFile) {
        try {
          imageUrl = await uploadMenuImage(imageFile)
        } catch {
          toast.error('Image upload failed — saving without new image')
        }
      }

      const payload = {
        name: form.name.trim(),
        description: form.description.trim(),
        price: Number(form.price),
        category: form.category,
        image: imageUrl,
        is_available: form.is_available,
        is_featured: form.is_featured,
      }

      if (isEdit) {
        await updateMenuItem(id, payload)
        toast.success('Product updated!')
      } else {
        await createMenuItem(payload)
        toast.success('Product created!')
      }

      navigate('/admin/products')
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (fetchLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center py-20">
          <svg className="animate-spin h-8 w-8 text-orange-500" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/admin/products')}
            className="p-2 rounded-xl hover:bg-gray-200 transition text-gray-600"
          >
            <FaArrowLeft />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              {isEdit ? 'Edit Product' : 'Add Product'}
            </h1>
            <p className="text-gray-500 mt-0.5">{isEdit ? 'Update product details' : 'Create a new menu item'}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow p-6 space-y-5">
          {/* Image upload */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Product Image</label>
            <div className="flex items-start gap-5">
              <div className="w-32 h-32 rounded-xl overflow-hidden bg-gray-100 border-2 border-dashed border-gray-200 flex-shrink-0">
                {imagePreview ? (
                  <img src={imagePreview} alt="preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300">
                    <FaUpload className="text-3xl" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <label className="flex items-center gap-2 cursor-pointer bg-gray-50 hover:bg-gray-100 border border-gray-200 px-4 py-2.5 rounded-xl transition text-sm font-medium text-gray-700">
                  <FaUpload className="text-orange-500" />
                  Upload Image
                  <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                </label>
                <p className="text-xs text-gray-400 mt-2">Or paste an image URL below</p>
                <input
                  type="url"
                  name="image"
                  value={form.image}
                  onChange={(e) => {
                    handleChange(e)
                    setImagePreview(e.target.value)
                    setImageFile(null)
                  }}
                  placeholder="https://..."
                  className="mt-2 w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
                />
              </div>
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Name *</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Classic Cheeseburger"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              placeholder="Describe the ingredients and flavors..."
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition resize-none"
            />
          </div>

          {/* Price & Category side by side */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Price (ብር) *</label>
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                placeholder="0"
                min="0"
                step="1"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Category *</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition bg-white"
                required
              >
                {categories.map((cat) => (
                  <option key={cat.key} value={cat.key}>
                    {cat.icon} {cat.key}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-3 cursor-pointer">
              <div
                onClick={() => setForm((p) => ({ ...p, is_available: !p.is_available }))}
                className={`w-12 h-6 rounded-full transition-colors relative ${form.is_available ? 'bg-orange-500' : 'bg-gray-300'}`}
              >
                <span
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.is_available ? 'translate-x-7' : 'translate-x-1'}`}
                />
              </div>
              <span className="text-sm font-medium text-gray-700">Visible on menu</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <div
                onClick={() => setForm((p) => ({ ...p, is_featured: !p.is_featured }))}
                className={`w-12 h-6 rounded-full transition-colors relative ${form.is_featured ? 'bg-orange-500' : 'bg-gray-300'}`}
              >
                <span
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.is_featured ? 'translate-x-7' : 'translate-x-1'}`}
                />
              </div>
              <span className="text-sm font-medium text-gray-700">Featured on homepage</span>
            </label>
          </div>

          {/* Submit */}
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white px-6 py-3 rounded-xl font-semibold transition shadow"
            >
              <FaSave />
              {loading ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Product'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/admin/products')}
              className="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 font-semibold transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  )
}

export default ProductForm
