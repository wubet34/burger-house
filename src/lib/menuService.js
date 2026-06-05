import { supabase } from './supabase'

/**
 * Fetch all menu items from Supabase.
 * Table: menu_items
 * Columns: id, name, description, price, category, image, is_available, created_at
 */
export const getMenuItems = async () => {
  const { data, error } = await supabase
    .from('menu_items')
    .select('*')
    .eq('is_available', true)
    .order('category')
    .order('created_at')

  if (error) throw error
  return data
}

/**
 * Fetch all menu items including unavailable (admin use)
 */
export const getAllMenuItems = async () => {
  const { data, error } = await supabase
    .from('menu_items')
    .select('*')
    .order('category')
    .order('created_at')

  if (error) throw error
  return data
}

/**
 * Fetch popular/featured items for homepage preview
 */
export const getPreviewItems = async (limit = 4) => {
  const { data, error } = await supabase
    .from('menu_items')
    .select('*')
    .eq('is_available', true)
    .eq('is_featured', true)
    .order('created_at')
    .limit(limit)

  if (error) throw error

  // Fallback: if no featured items, just get first N available items
  if (!data || data.length === 0) {
    const { data: fallback, error: fallbackError } = await supabase
      .from('menu_items')
      .select('*')
      .eq('is_available', true)
      .order('created_at')
      .limit(limit)
    if (fallbackError) throw fallbackError
    return fallback
  }

  return data
}

/**
 * Create a new menu item (admin)
 */
export const createMenuItem = async (item) => {
  const { data, error } = await supabase
    .from('menu_items')
    .insert([item])
    .select()
    .single()

  if (error) throw error
  return data
}

/**
 * Update an existing menu item (admin)
 */
export const updateMenuItem = async (id, updates) => {
  const { data, error } = await supabase
    .from('menu_items')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

/**
 * Delete a menu item (admin)
 */
export const deleteMenuItem = async (id) => {
  const { error } = await supabase
    .from('menu_items')
    .delete()
    .eq('id', id)

  if (error) throw error
}

/**
 * Upload an image to Supabase Storage and return the public URL
 */
export const uploadMenuImage = async (file) => {
  const fileExt = file.name.split('.').pop()
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
  const filePath = `menu/${fileName}`

  const { error: uploadError } = await supabase.storage
    .from('menu-images')
    .upload(filePath, file)

  if (uploadError) throw uploadError

  const { data } = supabase.storage
    .from('menu-images')
    .getPublicUrl(filePath)

  return data.publicUrl
}

/**
 * Delete an image from Supabase Storage
 */
export const deleteMenuImage = async (imageUrl) => {
  // Extract path from public URL
  const url = new URL(imageUrl)
  const pathParts = url.pathname.split('/menu-images/')
  if (pathParts.length < 2) return

  const { error } = await supabase.storage
    .from('menu-images')
    .remove([pathParts[1]])

  if (error) console.warn('Could not delete image:', error.message)
}
