import "./BookCard.css";

function BookCard({ book, isFavorite, onToggleFavorite }) {
  return (
    <div className="book-card">
      <div className="book-cover">
        <img src={book.cover} alt={book.title} />

        <button
          className="favorite-btn"
          onClick={() => onToggleFavorite(book)}
        >
          {isFavorite ? "❤️" : "🤍"}
        </button>
      </div>

      <div className="book-info">
        <h3>{book.title}</h3>
        <p>{book.author}</p>
        <p>{book.year}</p>
      </div>
    </div>
  );
}

export default BookCard;