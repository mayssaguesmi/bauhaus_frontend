import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import tsImage from "../public/ourserviceimage.webp"; // Mise à jour de l'importation

const HeroSectionService = () => {
  const sectionStyle = {
    backgroundImage: `url(${tsImage.src})`,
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
      
    </motion.section>
  );
};

export default HeroSectionService;
