import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";
import NavLink from "./Navlink";
import { Bars3Icon, XMarkIcon, ShoppingCartIcon, MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import MenuOverlay from "./MenuOverlay";
import Image from "next/image";
import { motion } from "framer-motion";

const navLinks = [
  {
    title: "HOME",
    path: "/home",
  },
  {
    title: "PAGES",
    path: "/page",
    dropdown: [
      { title: "About Us", path: "/About" },
      { title: "Our Services", path: "/service" },
      { title: "Our Team", path: "/page3" },
      { title: "Coming Soon", path: "/page4" },
      { title: "Our Process", path: "/page5" },
    ],
  },
  {
    title: "SERVICES",
    path: "/service",
    dropdown: [
      { title: "Design & Planning", path: "/service1" },
      { title: "Exterior Design", path: "/service2" },
      { title: "Custon Solutions", path: "/service3" },
      { title: "Furniture & Decor", path: "/service3" },
      { title: "Creating Concept", path: "/service3" },
    ],
  },
  {
    title: "CONTACTS",
    path: "/contact",
  },
  {
    title: "PORTFOLIO",
    path: "/portfolio",
  },
  {
    title: "BLOG",
    path: "/Blog",
  },
];

const Navbar = () => {
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef(null);

  const handleScroll = () => {
    if (window.scrollY > 0) {
      setScrolling(true);
    } else {
      setScrolling(false);
    }
  };

  const handleClickOutside = (event) => {
    if (searchRef.current && !searchRef.current.contains(event.target)) {
      setSearchOpen(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-20 bg-transparent bg-opacity-100 ${
        scrolling ? "hidden" : ""
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="flex items-center justify-between py-4 md:py-6">
          <Link href="/" className="text-2xl md:text-4xl text-white font-semibold flex items-center">
            <Image src="/white.webp" width={200} height={50} alt="Logo" />
          </Link>
          <div className="md:hidden">
            {!navbarOpen ? (
              <button
                onClick={() => setNavbarOpen(true)}
                className="flex items-center px-3 py-2 border rounded border-slate-200 text-slate-200 hover:text-white hover:border-white"
              >
                <Bars3Icon className="h-5 w-5" />
              </button>
            ) : (
              <button
                onClick={() => setNavbarOpen(false)}
                className="flex items-center px-3 py-2 border rounded border-slate-200 text-slate-200 hover:text-white hover:border-white"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            )}
          </div>
          <div className="hidden md:flex items-center justify-center flex-grow">
            <ul className="flex items-center space-x-8">
              {navLinks.map((link, index) => (
                <li
                  key={index}
                  className="relative menu-item"
                  onMouseEnter={() => link.dropdown && setDropdownOpen(link.title)}
                  onMouseLeave={() => link.dropdown && setDropdownOpen(null)}
                >
                  <NavLink href={link.path} title={link.title} />
                  {link.dropdown && dropdownOpen === link.title && (
                    <motion.ul
                      className="absolute top-full left-0 z-50 bg-white text-black w-48 shadow-lg menu-dropdown"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {link.dropdown.map((sublink, subIndex) => (
                        <li key={subIndex} className="p-2 hover:bg-gray-200">
                          <Link href={sublink.path} legacyBehavior>
                            <a>{sublink.title}</a>
                          </Link>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden md:flex items-center space-x-4 ml-auto">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-white hover:text-gray-400"
            >
              <MagnifyingGlassIcon className="h-6 w-6" />
            </button>
            <button className="text-white hover:text-gray-400">
              <ShoppingCartIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
        {navbarOpen ? <MenuOverlay links={navLinks} /> : null}
        {searchOpen && (
          <div
            ref={searchRef}
            className="fixed top-16 right-4 p-4 bg-white shadow-md z-30 w-80"
          >
            <input
              type="text"
              placeholder="Search..."
              className="w-full p-2 border border-gray-300 rounded"
              autoFocus
            />
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
