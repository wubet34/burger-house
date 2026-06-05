import React, { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { categories } from '../data/content'
import { getMenuItems } from '../lib/menuService'

const Menu = () => {
  const { translate } = useLanguage()
  const [menuItems, setMenuItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getMenuItems()
      .then(setMenuItems)
      .catch(() => {
        // Supabase not configured yet — silently show empty state
        setMenuItems([])
      })
      .finally(() => setLoading(false))
  }, [])

  const getItemsByCategory = (category) =>
    menuItems.filter((item) => item.category === category)

  const formatPrice = (price) => `${price} ብር`

  const handleOrderNow = (itemName) => {
    const phoneNumber = '251920291497'
    const message = `Hello, I would like to order ${itemName} from your menu.`
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <main className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <div className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">{translate('ourMenu')}</h1>
          <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full"></div>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mt-4">{translate('handcraftedWithLove')}</p>
        </div>
      </div>

      {/* Categories */}
      <section className="container mx-auto px-4 py-16">
        {loading ? (
          <div className="flex justify-center py-20">
            <svg className="animate-spin h-10 w-10 text-orange-500" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
          </div>
        ) : menuItems.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-2xl font-semibold mb-2">Menu coming soon</p>
            <p className="text-sm">Connect Supabase to load menu items.</p>
          </div>
        ) : (
          categories.map((category) => {
            const items = getItemsByCategory(category.key)
            if (items.length === 0) return null
            return (
              <div key={category.key} className="mb-20">
                <div className="text-center mb-12">
                  <span className="text-5xl">{category.icon}</span>
                  <h2 className="text-4xl font-bold text-gray-800 mt-3">
                    {translate(category.label)}
                  </h2>
                  <div className="w-24 h-1 bg-orange-500 mx-auto mt-4 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition duration-300 group"
                    >
                      <div className="relative overflow-hidden">
                        <img
                          src={item.image || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop'}
                          alt={item.name}
                          className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
                        />
                        <div className="absolute top-4 right-4 bg-orange-500 text-white px-4 py-2 rounded-full font-semibold shadow-lg">
                          {formatPrice(item.price)}
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-2xl font-bold text-gray-800 mb-3">{item.name}</h3>
                        <p className="text-gray-600 mb-6">{item.description}</p>
                        <button
                          onClick={() => handleOrderNow(item.name)}
                          className="w-full bg-orange-500 text-white py-3 rounded-xl hover:bg-orange-600 transition font-semibold"
                        >
                          {translate('orderNow')}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })
        )}
      </section>

      {/* CTA */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Ready to Taste the Best Burger?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Fresh ingredients, handcrafted recipes, and unforgettable flavor in every bite.
          </p>
          <a
            href="https://wa.me/251920291497"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-semibold transition"
          >
            Order via WhatsApp
          </a>
        </div>
      </section>
    </main>
  )
}

export default Menu
