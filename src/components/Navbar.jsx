import React, { useState } from 'react';

const tabHeaders = {
  home: 'Home',
  lectures: 'Lectures',
  notes: 'Notes',
  practicals: 'Practicals',
  projects: 'Projects'
};

const Navbar = ({ activeTab, onToggleTheme, isDark }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleMenuItemClick = (itemId) => {
    setActiveTab(itemId);
    setIsMobileMenuOpen(false); // Close mobile menu after selection
  };

  return (
    <>
      <nav className="top-0 z-0 w-full flex items-center justify-between px-6 h-16">
        <span className="text-2xl mt-4 font-semibold text-gray-900">{tabHeaders[activeTab]}</span>
        <button
        onClick={onToggleTheme}
        className="p-2 rounded-full hover:bg-gray-100"
        aria-label="Toggle dark mode"
        >
        {isDark ? (
            // Moon icon for dark mode
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" />
            </svg>
        ) : (
            // Sun icon for light mode
            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="5" />
            <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
        )}
        </button>
    </nav>

    </>
  );

};


export default Navbar;