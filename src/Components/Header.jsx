import React from "react";

const Header = () => {
  return (
    <header className="w-full border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-4">

        {/* Logo */}
        <div className="w-9 h-9 rounded-full border border-gray-400 flex items-center justify-center font-semibold text-sm cursor-pointer">
          K
        </div>

        {/* Menu */}
        <nav>
          <ul className="flex gap-8 text-gray-600 text-sm font-medium">
            <li>
              <a href="#about" className="hover:text-black transition">
                About
              </a>
            </li>

            <li>
              <a href="#skills" className="hover:text-black transition">
                Skills
              </a>
            </li>

            <li>
              <a href="#education" className="hover:text-black transition">
                Education
              </a>
            </li>

            <li>
              <a href="#contact" className="hover:text-black transition">
                Contact
              </a>
            </li>
          </ul>
        </nav>

      </div>
    </header>
  );
};

export default Header;