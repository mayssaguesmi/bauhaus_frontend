import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SectionthreePortfolio = () => {
  const [currentCategory, setCurrentCategory] = useState('all');

  const handleCategoryChange = (category) => {
    setCurrentCategory(category);
  };

  const sectionVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  // Définir les images pour chaque catégorie
  const images = {
    all: [
      'http://templates.thememodern.com/theratio/images/projects-grid/project1.jpg',
      'http://templates.thememodern.com/theratio/images/projects-grid/project2.jpg',
      'http://templates.thememodern.com/theratio/images/projects-grid/project3.jpg',
    ],
    architecture: [
      'http://templates.thememodern.com/theratio/images/projects-grid/project2.jpg',
      'http://templates.thememodern.com/theratio/images/projects-grid/project6.jpg',
      'http://templates.thememodern.com/theratio/images/projects-grid/project8.jpg',
    ],
    decor: [
      'http://templates.thememodern.com/theratio/images/projects-grid/project3.jpg',
      'http://templates.thememodern.com/theratio/images/projects-grid/project7.jpg',
    ],
    furniture: [
      'http://templates.thememodern.com/theratio/images/projects-grid/project4.jpg',
    ],
    interior: [
      'http://templates.thememodern.com/theratio/images/projects-grid/project1.jpg',
      'http://templates.thememodern.com/theratio/images/projects-grid/project5.jpg',
      'http://templates.thememodern.com/theratio/images/projects-grid/project9.jpg',
      'http://templates.thememodern.com/theratio/images/projects-grid/project10.jpg',
    ],
  };

  return (
    <div className="mt-8">
      {/* Liste horizontale des catégories */}
      <ul className="flex justify-center space-x-4">
        {Object.keys(images).map(category => (
          <li
            key={category}
            className={`text-sm cursor-pointer px-4 py-2 rounded ${currentCategory === category ? 'bg-gray-300 font-bold' : 'text-gray-600 hover:text-gray-800'}`}
            onClick={() => handleCategoryChange(category)}
          >
            {category.toUpperCase()}
          </li>
        ))}
      </ul>

      {/* Contenu dynamique en fonction de la catégorie sélectionnée */}
      <motion.section
        id={currentCategory}
        className="py-8"
        initial="initial"
        animate="animate"
        variants={sectionVariants}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {images[currentCategory].map((image, index) => (
            <motion.img
              key={index}
              src={image}
              alt={`${currentCategory}-${index}`}
              className="w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.5, delay: index * 0.1 } }}
            />
          ))}
        </div>
      </motion.section>
    </div>
  );
}

export default SectionthreePortfolio;
