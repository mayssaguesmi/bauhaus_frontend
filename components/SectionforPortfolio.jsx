import React, { useState } from 'react';

const SectionforPortfolio = () => {
  const [images, setImages] = useState([
    'http://templates.thememodern.com/theratio/images/projects-grid/project8.jpg',
    'http://templates.thememodern.com/theratio/images/projects-grid/project4.jpg',
    'http://templates.thememodern.com/theratio/images/projects-grid/project10.jpg',
  ]);

  const loadMoreImages = () => {
    // Charger d'autres images - exemple avec des URLs statiques
    setImages([
      'http://templates.thememodern.com/theratio/images/projects-grid/project2.jpg',
      'http://templates.thememodern.com/theratio/images/projects-grid/project3.jpg',
      'http://templates.thememodern.com/theratio/images/projects-grid/project6.jpg',
    ]);
  };

  return (
    <div className="flex flex-col items-center justify-center mt-8">
      {/* Afficher les images actuelles */}
      <div className="grid grid-cols-3 gap-4">
        {images.map((imageUrl, index) => (
          <img
            key={index}
            src={imageUrl}
            alt={`Image ${index + 1}`}
            className="w-full h-auto"
          />
        ))}
      </div>
      {/* Bouton pour charger plus d'images */}
      <button
        className="bg-black text-white py-2 px-4 mt-4 rounded"
        onClick={loadMoreImages}
      >
        READ MORE
      </button>
    </div>
  );
};

export default SectionforPortfolio;
