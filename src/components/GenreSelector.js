// GenreSelector.js
import React from "react";

const genres = [
  { id: 28, name: "Action" },
  { id: 35, name: "Comedy" },
  { id: 27, name: "Horror" },
  { id: 53, name: "Thriller" },
  // Add more as needed
];

function GenreSelector({ onGenreSelect }) {
  return (
    <div className="genre-selector">
      {genres.map((genre) => (
        <button
          key={genre.id}
          onClick={() => onGenreSelect(genre.id, genre.name)}
          className="genre-button"
        >
          {genre.name}
        </button>
      ))}
    </div>
  );
}

export default GenreSelector;
