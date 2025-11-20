import React from 'react';
import '../Css/CategoryCard.css'; // Assure-toi d'avoir ce fichier CSS

function CategoryCard({ icon, title, description }) {
  return (
    <div className="categoryCard">
      {icon && <div className="icon" aria-hidden="true">{icon}</div>}
      <h3 className="title">{title}</h3>
      <p className="description">{description}</p>
    </div>
  );
}

export default CategoryCard;
