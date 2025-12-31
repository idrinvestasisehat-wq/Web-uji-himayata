import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import Logo from './Logo';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleMenu = () => setIsOpen(!isOpen);

  const toggleDropdown = (label: string) => {
    if (activeDropdown === label) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(label);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-24">
          <div className="flex-shrink-0 flex items-center cursor-pointer">
            <NavLink to="/" className="flex items-center gap-3">
              <div className="p-1 rounded-lg">
                <Logo className="h-10 w-10 md:h-12 md:w-12" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-black text-xl text-emerald-850 leading-none tracking-tight">PT CIPTA</span>
                <span className="font-heading font-bold text-lg text-emerald-600 leading-none tracking-tight">HIMAYATA</span>
              </div>
            </NavLink>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="relative group">
                {item.children ? (
                  <div className="group inline-block relative">
                    <button className="flex items-center gap-1 text-sm font-heading font-semibold text-gray-600 hover:text-emerald-850 uppercase tracking-wide transition-colors duration-200 py-2">
                      {item.label}
                      <ChevronDown className="h-4 w-4" />
                    </button>
                    <div className="absolute left-0 mt-0 w-56 bg-white border border-gray-100 shadow-xl rounded-b-lg overflow-hidden hidden group-hover:block animate-fadeIn z-50">
                       <div className="h-1 bg-emerald-850 w-full"></div>
                       {item.children.map((child, idx) => (
                         <NavLink 
                           key={idx}
                           to={child.path}
                           className="block px-4 py-3 text-sm text-gray-600 hover:bg-emerald-50 hover:text-emerald-850 transition-colors border-b border-gray-50 last:border-0"
                         >
                           {child.label}
                         </NavLink>
                       ))}
                    </div>
                  </div>
                ) : (
                  <NavLink 
                    to={item.path} 
                    className={({ isActive }) =>
                      `text-sm font-heading font-semibold uppercase tracking-wide transition-colors duration-200 ${
                        isActive ? 'text-emerald-850' : 'text-gray-600 hover:text-emerald-850'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-600 hover:text-emerald-850 focus:outline-none p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg h-screen overflow-y-auto pb-20">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {NAV_ITEMS.map((item) => (
              <div key={item.label}>
                {item.children ? (
                  <div>
                    <button 
                      onClick={() => toggleDropdown(item.label)}
                      className="flex items-center justify-between w-full px-3 py-3 rounded-md text-base font-bold text-gray-800 hover:bg-gray-50"
                    >
                      {item.label}
                      <ChevronDown className={`h-5 w-5 transition-transform ${activeDropdown === item.label ? 'rotate-180' : ''}`} />
                    </button>
                    {activeDropdown === item.label && (
                      <div className="pl-6 space-y-1 bg-gray-50 rounded-lg my-1">
                        {item.children.map((child, idx) => (
                          <NavLink
                            key={idx}
                            to={child.path}
                            onClick={() => setIsOpen(false)}
                            className="block px-3 py-3 text-sm font-medium text-gray-600 hover:text-emerald-850"
                          >
                            {child.label}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `block px-3 py-3 rounded-md text-base font-bold ${
                        isActive ? 'bg-emerald-50 text-emerald-850' : 'text-gray-800 hover:bg-gray-50'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;