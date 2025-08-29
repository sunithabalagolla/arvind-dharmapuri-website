import React from "react";
import img1 from "../../assets/carousels_image1.png";
import img2 from "../../assets/carousels_image2.png";
import img3 from "../../assets/carousels_image3.png";
import logo from '../../assets/logo.png';
import { FaSearch, FaUser, FaGlobe, FaBars, FaTimes } from "react-icons/fa";
import "./Carousels.css";

export default function Carousels() {
  return (
    <div id="carouselExampleIndicators" className="carousel slide">
      {/* Indicators */}
      <div className="carousel-indicators">
        <button
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide-to="0"
          className="active"
          aria-current="true"
          aria-label="Slide 1"
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide-to="1"
          aria-label="Slide 2"
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide-to="2"
          aria-label="Slide 3"
        ></button>
      </div>

      {/* Slides */}
      <div className="carousel-inner position-relative">
        {/* Navbar inside carousel */}
       <nav className="carousel-navbar">
          <div className="navbar-left">
            <img src={logo} alt="Logo" className="logo" />
          </div>
          <ul className="nav-items">
            <li><a href="#login">Login/Signup</a></li>
          </ul>
        </nav>
        
        <div className="carousel-item active">
          <img src={img1} className="d-block w-100" alt="Slide 1" />
        </div>
        <div className="carousel-item">
          <img src={img2} className="d-block w-100" alt="Slide 2" />
        </div>
        <div className="carousel-item">
          <img src={img3} className="d-block w-100" alt="Slide 3" />
        </div>
      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExampleIndicators"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExampleIndicators"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
}
