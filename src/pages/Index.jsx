import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { getPreviewItems } from '../lib/menuService'
import { GiHamburger } from 'react-icons/gi'

const Index = () => {
  const { translate } = useLanguage()
  const [previewItems, setPreviewItems] = useState([])

  useEffect(() => {
    getPreviewItems(4).then(setPreviewItems).catch(() => setPreviewItems([]))
  }, [])

  const formatPrice = (price) => `${price} ብር`

  const handleOrderNow = (itemName) => {
    const message = `Hello, I would like to order ${itemName} from your menu.`
    window.open(`https://wa.me/251911234567?text=${encodeURIComponent(message)}`, '_blank')
  }

  const handleOrderNowHero = () => {
    const message = 'Hello, I would like to place an order from your menu.'
    window.open(`https://wa.me/251911234567?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-50 via-white to-orange-100 dark:from-[#0D1117] dark:via-[#161B22] dark:to-[#0D1117] py-20 transition-colors">
        <div className="container mx-auto px-4">
          <div className="flex flex-col-reverse lg:flex-row items-center gap-16">
            <div className="flex-1 text-center lg:text-left">
              <span className="inline-flex items-center gap-2 bg-orange-100 dark:bg-[#1c2128] text-orange-600 dark:text-[#58A6FF] px-4 py-2 rounded-full font-semibold">
                <GiHamburger className="text-xl" /> {translate('bestBurger')}
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold mt-6 leading-tight text-gray-900 dark:text-[#F0F6FC]">
                {translate('deliciousBurgers')}
                <span className="text-orange-500 block">{translate('madeFresh')}</span>
              </h1>
              <p className="text-gray-600 dark:text-[#8B949E] text-lg mt-6 max-w-xl mx-auto lg:mx-0">
                {translate('heroDescription')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center lg:justify-start">
                <button onClick={handleOrderNowHero} className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg transition">
                  {translate('orderNow')}
                </button>
                <Link to="/menu">
                  <button className="border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-8 py-4 rounded-xl font-semibold transition">
                    {translate('viewFullMenu')}
                  </button>
                </Link>
              </div>
            </div>
            <div className="flex-1">
              <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1000" alt="Burger" className="w-full max-w-lg mx-auto rounded-3xl shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Popular Menu */}
      {previewItems.length > 0 && (
        <section className="py-20 bg-gray-50 dark:bg-[#0D1117] transition-colors">
          <div className="container mx-auto px-4">
            <div className="text-center mb-14">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-[#F0F6FC]">{translate('popularItems')}</h2>
              <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full mt-4"></div>
              <p className="text-gray-600 dark:text-[#8B949E] mt-5 text-lg">{translate('tryOurLovedDishes')}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
              {previewItems.map((item) => (
                <div key={item.id} className="group bg-white dark:bg-[#161B22] border border-transparent dark:border-[#30363D] rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition duration-300">
                  <div className="relative overflow-hidden">
                    <img src={item.image || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop'} alt={item.name} className="h-60 w-full object-cover group-hover:scale-110 transition duration-500" />
                    <div className="absolute top-4 right-4 bg-orange-500 text-white px-4 py-2 rounded-full font-bold shadow-lg">{formatPrice(item.price)}</div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-[#F0F6FC] mb-2">{item.name}</h3>
                    <p className="text-gray-500 dark:text-[#8B949E] text-sm mb-5">{item.description}</p>
                    <button onClick={() => handleOrderNow(item.name)} className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold transition">
                      {translate('orderNow')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-14">
              <Link to="/menu">
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-xl font-semibold text-lg shadow-lg transition">
                  {translate('seeAllMenu')}
                </button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-gray-50 dark:bg-[#0D1117] py-20 border-t border-gray-200 dark:border-[#30363D] transition-colors">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-[#F0F6FC]">Ready For Your Next Meal?</h2>
          <p className="max-w-2xl mx-auto text-lg mb-8 text-gray-600 dark:text-[#8B949E]">Fresh ingredients, handcrafted burgers, and unforgettable flavors delivered with care.</p>
          <button onClick={handleOrderNowHero} className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition shadow-lg">
            {translate('orderNow')}
          </button>
        </div>
      </section>
    </main>
  )
}

export default Index
