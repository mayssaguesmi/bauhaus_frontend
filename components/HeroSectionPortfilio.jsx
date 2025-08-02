import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import img8 from "../public/img8.png"; // Mettez à jour l'importation

const HeroSectionPortfilio = () => {
  const sectionStyle = {
    backgroundImage: `url(https://www.lescuisinesdarno.com/Images/realisations/Cuisine-noire-bois/amenagement-cuisine-noire-bois-Lyon-0.jpg)`, // Utilisation de l'image locale
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };

  return (
    <motion.section 
      className="h-[50vh] relative flex items-center justify-center" 
      style={sectionStyle}
      initial={{ opacity: 0, y: 50 }} // Valeurs initiales pour l'animation
      animate={{ opacity: 1, y: 0 }} // Valeurs finales pour l'animation
      transition={{ duration: 1 }} // Durée de l'animation
    >
      <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
        <h1 className="text-white text-4xl font-bold">PORTFOLIO</h1>
      </div>
    </motion.section>
  );
};

export default HeroSectionPortfilio;
