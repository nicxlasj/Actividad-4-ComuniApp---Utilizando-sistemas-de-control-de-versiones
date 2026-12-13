import { useState } from 'react';
import Dropdown from './Dropdown';
import UserMenu from './UserMenu';
import { localidades, categorias } from '../constants/menuOptions';

function Navbar({ userName, userAvatar }) {
  const [openMenu, setOpenMenu] = useState(null);

  const toggleDropdown = (name) => setOpenMenu((current) => (current === name ? null : name));

  const closeDropdowns = () => setOpenMenu(null);

  return (
    <nav className="bg-white shadow-md px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-8">
          <span className="text-2xl font-bold text-blue-600">ComuniApp</span>
          <ul className="flex gap-6 text-gray-600 relative">
            <li><a href="/" className="hover:text-blue-600 transition">Inicio</a></li>
            <Dropdown
              name="localidades"
              label="Localidades"
              options={localidades}
              isOpen={openMenu === 'localidades'}
              onToggle={toggleDropdown}
              onBlur={closeDropdowns}
            />
            <Dropdown
              name="categorias"
              label="Categorías"
              options={categorias}
              isOpen={openMenu === 'categorias'}
              onToggle={toggleDropdown}
              onBlur={closeDropdowns}
            />
            <li><a href="/" className="hover:text-blue-600 transition">Contacto</a></li>
          </ul>
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar servicios..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
            />
            <svg className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </div>
        </div>
        <UserMenu
          userName={userName}
          userAvatar={userAvatar}
          isOpen={openMenu === 'userMenu'}
          onToggle={toggleDropdown}
          onBlur={() => setTimeout(closeDropdowns, 150)}
        />
      </div>
    </nav>
  );
}

export default Navbar;
