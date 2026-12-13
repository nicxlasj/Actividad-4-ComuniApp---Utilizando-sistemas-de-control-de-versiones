import { Link } from 'react-router-dom';
import { userMenuOptions } from '../constants/menuOptions';

function UserMenu({ userName, userAvatar, isOpen, onToggle, onBlur }) {
  return (
    <div className="flex items-center gap-3 relative">
      <button onClick={() => onToggle('userMenu')} onBlur={onBlur} className="flex items-center gap-2 hover:bg-gray-100 p-2 -m-2 rounded-lg transition">
        <span className="text-gray-700 font-medium">{userName}</span>
        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
      </button>
      <img src={userAvatar} alt="Usuario" className="w-10 h-10 rounded-full border-2 border-blue-500" />
      {isOpen && (
        <ul className="absolute top-full right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg py-2 min-w-48 z-50">
          {userMenuOptions.map((option) => (
            <li key={option}>
              {option === 'Publicar un servicio' ? (
                  <Link to="/save-service" className="block px-4 py-2 hover:bg-gray-100 text-gray-700">{option}</Link>
              ) : (
                <a href="/" className="block px-4 py-2 hover:bg-gray-100 text-gray-700">{option}</a>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default UserMenu;
