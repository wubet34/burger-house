import React, { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { categories } from '../data/content'
import { getMenuItems } from '../lib/menuService'
import { Search, X, UtensilsCrossed } from 'lucide-react'
import { GiHamburger, GiFrenchFries, GiSodaCan } from 'react-icons/gi'
import { MdOutlineLocalDrink } from 'react-icons/md'

// Map category key to icon component
const CategoryIcon = ({ name, className = '' }) => {
  if (name === 'Burgers') return <GiHamburger className={className} />
  if (name === 'Sides') return <GiFrenchFries className={className} />
  if (name === 'Drinks') return <MdOutlineLocalDrink className={className} />
  return <UtensilsCrossed className={className} />
}

const Menu = () => {
  const { translate } = useLanguage()
  const [menuItems, setMenuItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  useEffect(() => {
    getMenuItems().then(setMenuItems).catch(() => setMenuItems([])).finally(() => setLoading(false))
  }, [])

  const formatPrice = (price) => `${price} ብር`

  const handleOrderNow = (itemName) => {
    const message = `Hello, I would like to order ${itemName} from your menu.`
    window.open(`https://wa.me/251911234567?text=${encodeURIComponent(message)}`, '_blank')
  }

  const filtered = menuItems.filter((item) => {
    const matchCat = activeCategory === 'All' || item.category === activeCategory
    const matchSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description?.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  const getItemsByCategory = (category) =>
    filtered.filter((item) => item.category === category)

  const allCategories = [
    { key: 'All', label: 'All' },
    ...categories,
  ]

  return (
    <main className="bg-gray-50 dark:bg-[#0D1117] min-h-screen transition-colors">
      {/* Hero */}
      <div className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-gray-900 dark:text-[#F0F6FC]">
            {translate('ourMenu')}
          </h1>
          <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full"></div>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mt-4 text-gray-600 dark:text-[#8B949E]">
            {translate('handcraftedWithLove')}
          </p>
        </div>
      </div>

      {/* Search + Filter */}
      <div className="container mx-auto px-4 pb-8">
        {/* Search */}
        <div className="relative max-w-xl mx-auto mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-[#8B949E] w-4 h-4" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search menu..."
            className="w-full bg-white dark:bg-[#161B22] border border-gray-200 dark:border-[#30363D] text-gray-800 dark:text-[#F0F6FC] placeholder-gray-400 dark:placeholder-[#8B949E] rounded-2xl pl-11 pr-10 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-[#F0F6FC]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap justify-center gap-3">
          {allCategories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition
                ${activeCategory === cat.key
                  ? 'bg-orange-500 text-white shadow-lg scale-105'
                  : 'bg-white dark:bg-[#161B22] border border-gray-200 dark:border-[#30363D] text-gray-700 dark:text-[#8B949E] hover:border-orange-400 hover:text-orange-500 dark:hover:text-orange-400'
                }`}
            >
              {cat.key === 'All'
                ? <UtensilsCrossed className="w-4 h-4" />
                : <CategoryIcon name={cat.key} className="text-lg" />
              }
              <span>{cat.key === 'All' ? 'All' : translate(cat.label)}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Items */}
      <section className="container mx-auto px-4 pb-16">
        {loading ? (
          <div className="flex justify-center py-20">
            <svg className="animate-spin h-10 w-10 text-orange-500" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <Search className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-[#30363D]" />
            <p className="text-2xl font-semibold text-gray-700 dark:text-[#F0F6FC] mb-2">No items found</p>
            <p className="text-gray-500 dark:text-[#8B949E]">Try a different search or category</p>
            <button
              onClick={() => { setSearch(''); setActiveCategory('All') }}
              className="mt-4 text-orange-500 hover:text-orange-600 font-semibold"
            >
              Clear filters
            </button>
          </div>
        ) : activeCategory === 'All' ? (
          categories.map((category) => {
            const items = getItemsByCategory(category.key)
            if (items.length === 0) return null
            return (
              <div key={category.key} className="mb-20">
                <div className="text-center mb-12">
                  <CategoryIcon name={category.key} className="text-6xl text-orange-500 mx-auto mb-3" />
                  <h2 className="text-4xl font-bold text-gray-800 dark:text-[#F0F6FC] mt-3">
                    {translate(category.label)}
                  </h2>
                  <div className="w-24 h-1 bg-orange-500 mx-auto mt-4 rounded-full"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {items.map((item) => (
                    <MenuCard key={item.id} item={item} formatPrice={formatPrice} onOrder={handleOrderNow} translate={translate} />
                  ))}
                </div>
              </div>
            )
          })
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((item) => (
              <MenuCard key={item.id} item={item} formatPrice={formatPrice} onOrder={handleOrderNow} translate={translate} />
            ))}
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="bg-white dark:bg-[#161B22] border-t dark:border-[#30363D] py-20 transition-colors">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-800 dark:text-[#F0F6FC] mb-4">
            Ready to Taste the Best Burger?
          </h2>
          <p className="text-gray-600 dark:text-[#8B949E] max-w-2xl mx-auto mb-8">
            Fresh ingredients, handcrafted recipes, and unforgettable flavor in every bite.
          </p>
          <a
            href="https://wa.me/251911234567"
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

const MenuCard = ({ item, formatPrice, onOrder, translate }) => (
  <div className="bg-white dark:bg-[#161B22] border border-transparent dark:border-[#30363D] rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition duration-300 group">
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
      <h3 className="text-2xl font-bold text-gray-800 dark:text-[#F0F6FC] mb-3">{item.name}</h3>
      <p className="text-gray-600 dark:text-[#8B949E] mb-6">{item.description}</p>
      <button
        onClick={() => onOrder(item.name)}
        className="w-full bg-orange-500 text-white py-3 rounded-xl hover:bg-orange-600 transition font-semibold"
      >
        {translate('orderNow')}
      </button>
    </div>
  </div>
)

export default Menu
