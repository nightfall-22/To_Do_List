import React from 'react';

function Filters({ currentFilter, setFilter }) {
  const options = ['Toutes', 'En cours', 'Terminées'];
  
  return (
    <div className="filters">
      {options.map(opt => (
        <button 
          key={opt} 
          onClick={() => setFilter(opt)}
          className={currentFilter === opt ? 'active' : ''}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

export default Filters;