function Dropdown({ name, label, options, isOpen, onToggle, onBlur }) {
  return (
    <li>
      <button onClick={() => onToggle(name)} onBlur={onBlur} className="hover:text-blue-600 transition flex items-center gap-1">
        {label}
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
      </button>
      {isOpen && (
        <ul className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg py-2 min-w-40 z-50">
          {options.map((option) => (
            <li key={option}><a href="/" className="block px-4 py-2 hover:bg-gray-100 text-gray-700">{option}</a></li>
          ))}
        </ul>
      )}
    </li>
  );
}

export default Dropdown;
