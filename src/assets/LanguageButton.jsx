import React from 'react';

function LanguageButton({ language, onClick, isSelected }) {
  const buttonClass = isSelected ? 'btn btn-warning' : 'btn btn-primary';

return (
    <button onClick={onClick} className={buttonClass}>
      {language.title}
    </button>
  );
};

export default LanguageButton;