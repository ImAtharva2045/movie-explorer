// src/App.js
import React, { useState } from 'react';
import './App.css';
import './styles/CategoryPage.css';
import CategoryPage from './pages/CategoryPage';
import genres from './data/genres';

function App() {
  const [selectedGenre, setSelectedGenre] = useState(genres[0]);

  return (
    <div className="App">
      <h1 style={{ color: 'white' }}>🎥 Movie Explorer</h1>
      <div className="genre-buttons">
        {genres.map((genre) => (
          <button
            key={genre.id}
            onClick={() => setSelectedGenre(genre)}
            className={`genre-button ${
              genre.id === selectedGenre.id ? 'active' : ''
            }`}
          >
            {genre.name}
          </button>
        ))}
      </div>

      <CategoryPage genreId={selectedGenre.id} genreName={selectedGenre.name} />
    </div>
  );
}


export default App;

