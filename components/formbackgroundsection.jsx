import React from "react";

import tsImage from "../public/backgroundform2.jpg";
import ContactForm from "@/components/ContactForm";
import styles from "./styles.module.css";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaYoutube, FaHome, FaEnvelope, FaBriefcase, FaPhone } from 'react-icons/fa';
const FormBackgroundsection = () => {
  const sectionStyle = {
    backgroundImage: `url(${tsImage.src})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };

  return (
    <section  className="h-screen flex items-center justify-center relative" style={sectionStyle}>
      <div id="abc" className="absolute left-4 flex space-x-4 z-50">
        <FaFacebook id="fb"
          size={30}
          className={`text-black hover:text-blue-800 ${styles.iconHover}`}
          onClick={() => window.open('https://www.facebook.com', '_blank')}
        />
        <FaInstagram id="ig"
          size={30}
          className={`text-black hover:text-pink-800 ${styles.iconHover}`}
          onClick={() => window.open('https://www.instagram.com', '_blank')}
        />
        <FaTwitter id="tw"
          size={30}
          className={`text-black hover:text-blue-600 ${styles.iconHover}`}
          onClick={() => window.open('https://twitter.com', '_blank')}
        />
        <FaLinkedin id="in"
          size={30}
          className={`text-black hover:text-blue-800 ${styles.iconHover}`}
          onClick={() => window.open('https://www.linkedin.com', '_blank')}
        />
        <FaYoutube id="yt"
          size={30}
          className={`text-black hover:text-red-800 ${styles.iconHover}`}
          onClick={() => window.open('https://www.youtube.com', '_blank')}
        />
        <div className="my-20 mx-auto max-w-xl bg-gray font-[sans-serif] p-8 rounded-md relative z-10 ml-auto mr-4 mt-24">
  <h1 className="text-3xl text-[#333] font-extrabold text-center mb-4"></h1>
  
</div>
<div >
          
        </div>
        <div className="bg-gray-300 p-8 rounded-lg">
      <div className="flex flex-col items-start justify-center relative z-10 text-black space-y-4">
        <p className="flex items-center mb-4">
          <FaHome id="addr" className="mr-2 text-black" />
          <span>
            <strong className="text-black">ADRESSE:</strong><br />
            Imm TITANIUM, B31, Les Berges du Lac 2<br />
            1053 Tunis - Tunisie
          </span>
        </p>
        <p className="flex items-center mb-4">
          <FaEnvelope id="email" className="mr-2 text-black" />
          <span>
            <strong className="text-black">EMAIL:</strong><br />
            mail@ark-architecture.tn
          </span>
        </p>
        <p className="flex items-center mb-4">
          <FaBriefcase id="stage" className="mr-2 text-black" />
          <span>
            <strong className="text-black">STAGES:</strong><br />
            stages@ark-architecture.tn
          </span>
        </p>
        <p className="flex items-center mb-4">
          <FaBriefcase id="em" className="mr-2 text-black" />
          <span>
            <strong className="text-black">EMPLOI:</strong><br />
            embauche@ark-architecture.tn
          </span>
        </p>
        <p className="flex items-center mb-4">
          <FaPhone id="ph" className="mr-2 text-black" />
          <span>
            <strong className="text-black">TÉL:</strong><br />
            (+216) 70 037 256
          </span>
        </p>
      </div>
    </div>
      


      </div>
      <div id="form" className="my-20 mx-auto max-w-xl bg-gray font-[sans-serif] p-8 rounded-md relative z-10 ml-auto mr-4 mt-24">
  <h1 className="text-3xl text-[#333] font-extrabold text-center mb-4"></h1>
  <ContactForm />
</div>


    </section>
  );
};

export default FormBackgroundsection;
