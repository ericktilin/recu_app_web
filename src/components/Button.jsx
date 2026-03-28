import React from 'react';

function Button({ text, onClick, type = "button" }) {
  return (
    <button 
      type={type} 
      onClick={onClick}
      className="btn-reutilizable" 
    >
      {text}
    </button>
  );
}

export default Button;