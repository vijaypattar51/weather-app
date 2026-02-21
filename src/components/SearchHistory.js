import React from 'react';

function SearchHistory({ history, onSelect }) {
  return (
    <div className="search-history">
      <h3>Recent Searches</h3>
      <div className="history-list">
        {history.map((city, index) => (
          <button key={index} onClick={() => onSelect(city)}>
            {city}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchHistory;