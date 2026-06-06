import React from 'react'
import { useTheme } from '../context/ThemeContext'
import { FaSun, FaMoon } from 'react-icons/fa'

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#30363D] transition text-gray-600 dark:text-[#8B949E]"
    >
      {isDark ? <FaSun className="text-yellow-400 text-lg" /> : <FaMoon className="text-gray-500 text-lg" />}
    </button>
  )
}

export default ThemeToggle
