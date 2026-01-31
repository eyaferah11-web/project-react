import { useState } from "react";
import "./App.css";

import books from "./data/books";
import BookCard from "./components/BookCard";
import SearchBar from "./components/SearchBar";
import Navbar from "./components/Navbar";

function App() {
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);

  function toggleFavorite(book) {
    const exists = favorites.some((b) => b.id === book.id);

    if (exists) {
      setFavorites(favorites.filter((b) => b.id !== book.id));
    } else {
      setFavorites([...favorites, book]);
    }
  }

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  const booksToShow = showFavorites ? favorites : filteredBooks;

  return (
    <div className="app">
      <Navbar
        showFavorites={showFavorites}
        setShowFavorites={setShowFavorites}
      />

      {!showFavorites && (
        <SearchBar search={search} setSearch={setSearch} />
      )}

      <div className="book-list">
        {booksToShow.length === 0 && (
          <p style={{ opacity: 0.7 }}>No books to display.</p>
        )}

        {booksToShow.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            isFavorite={favorites.some((b) => b.id === book.id)}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>
    </div>
  );
}

export default App;