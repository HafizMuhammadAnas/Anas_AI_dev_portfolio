import React from 'react'
import ThemeToggle from '../ThemeToggle'
import { NavLink } from 'react-router-dom';
import { navLinks } from '../../config/site'
const Headers = () => {
  return (
    <header className="sticky top-0 w-full px-6 sm:px-12 lg:px-24 py-4 flex items-center justify-between bg-background border-b border-border transition-colors duration-300 z-50">
      <div className="text-xl font-bold text-gray-900 dark:text-white">
        Hafiz Anas
      </div>

      <nav className="flex items-center gap-6">
        {navLinks.map(({ label, to }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `transition text-sm font-medium ${isActive ? 'text-gray-900 dark:text-white underline underline-offset-4' : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'}`
            }
          >
            {label}
          </NavLink>
        ))}
        {/* <Link
          to="/contact"
          className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition"
        >
          Contact
        </Link> */}

        {/* Dark/Light mode switch */}
        <ThemeToggle />
      </nav>
    </header>
  )
}

export default Headers