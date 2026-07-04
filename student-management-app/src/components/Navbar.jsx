const Navbar = ({ darkMode, toggleTheme }) => {
  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        
        <div>
          <h1 className="text-3xl font-bold">
            🎓 Student Management App
          </h1>

          <p className="text-sm text-blue-100">
            React Assignment
          </p>
        </div>

        <button
          onClick={toggleTheme}
          className="bg-white text-blue-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200 transition"
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>

      </div>
    </nav>
  );
};

export default Navbar;