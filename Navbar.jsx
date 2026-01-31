import "./Navbar.css";

function Navbar({ showFavorites, setShowFavorites }) {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <h2 className="logo">The Book Library</h2>

        <button
          className="nav-btn"
          onClick={() => setShowFavorites(!showFavorites)}
        >
          {showFavorites ? "View All Books" : "View Favorites "}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
