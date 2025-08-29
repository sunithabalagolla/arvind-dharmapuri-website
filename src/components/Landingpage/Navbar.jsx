import React, { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react"; // icons
import logo from '../../assets/logo.png';
import searchIcon from '../../assets/search_icon.png';
import Carousels from "./Carousels";


export default function NavBar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const popupRef = useRef(null);

  // Close popup when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  return (
    <>
      <header className="navbar">
        <div className="navbar-container">
          {/* Logo */}
          <div className="navbar-logo">
            <img src={logo} alt="Logo" className="logo-img" />
          </div>

          {/* Search Button */}
          <div className="search-wrapper">
            <button className="search-btn" onClick={() => setIsSearchOpen(!isSearchOpen)}>
              <img src={searchIcon} alt="Search" className="search-icon" />
              <span>Search here</span>
            </button>

            {/* Full-width Popup Search */}
            {isSearchOpen && (
              <div className="search-popup" ref={popupRef}>
                <div className="search-popup-header">
                  <h3>Search</h3>
                  <button className="close-popup-btn" onClick={() => setIsSearchOpen(false)}>
                    <X size={24} />
                  </button>
                </div>

                <div className="search-popup-content">
                  <input type="text" placeholder="Type to search..." autoFocus />
                  <button className="search-submit-btn">
                    <img src={searchIcon} alt="Search" />
                  </button>
                </div>

                <div className="search-history">
                  <div className="recent-search">
                    <h4>Recent Search</h4>
                    <ul>
                      <li>Election Results</li>
                      <li>Government Policies</li>
                      <li>Press Releases</li>
                    </ul>
                  </div>

                  <div className="popular-search">
                    <h4>Popular Search</h4>
                    <ul>
                      <li>BJP News</li>
                      <li>Leadership</li>
                      <li>Campaign Updates</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Section */}
          <div className="navbar-right">
            <button className="lang-btn">🌐 EN</button>
            <button className="login-btn">Login / Signup</button>

            {/* Desktop Links */}
            <nav className="navbar-links">
              <a href="#">About</a>
              <a href="#">My View</a>
              <a href="#">Press</a>
              <a href="#">Get in Touch</a>
              <a href="#">NewsLetter</a>
            </nav>

            {/* Hamburger Menu (Mobile) */}
            <button className="menu-btn" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
              {isSidebarOpen ? <X size={28} color="white" /> : <Menu size={28} color="white" />}
            </button>
          </div>
        </div>

        {/* Mobile Sidebar */}
        {isSidebarOpen && (
          <div className="sidebar">
            <a href="#">About</a>
            <a href="#">My View</a>
            <a href="#">Get in Touch</a>
            <a href="#">NewsLetter</a>
            <button className="close-sidebar" onClick={() => setIsSidebarOpen(false)}>Close</button>
          </div>
        )}
      </header>

<div className="">
 <Carousels></Carousels>
</div>


    </>
  );
}
