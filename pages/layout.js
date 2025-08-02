// components/Layout.js
import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Footer from '@/components/footer';
import Navbar from '@/components/Navbar';

const Layout = ({ children }) => {
  return (
    <>
      
     
      <main>
        <Navbar/>
        {children}
        <Footer/>
      </main>
      
    </>
  );
};

export default Layout;
