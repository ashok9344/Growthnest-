import React, { useState, useEffect } from "react";
import { Navbar as BSNavbar, Nav, Container } from "react-bootstrap";
import { NavLink, useLocation } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import logoImg from "../assets/logo-bird.png";
import "./navbar.css";

const Navitem = ({ name, path, onNavClick }) => {
  return (
    <Nav.Link
      as={NavLink}
      to={path}
      end={path === "/"}
      className="nav-item-custom"
      onClick={onNavClick}
    >
      <span className="nav-item-text">{name}</span>
    </Nav.Link>
  );
};

const Navbar = () => {
  const [expanded, setExpanded] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setExpanded(false);
  }, [location.pathname]);

  const closeMenu = () => setExpanded(false);

  return (
    <header className="navbar-wrapper">
      <BSNavbar 
        expand="lg" 
        expanded={expanded}
        onToggle={(isExpanded) => setExpanded(isExpanded)}
        className="custom-navbar"
        aria-label="Main navigation"
      >
        <Container fluid className="px-2 px-md-3">
          {/* Brand Logo & Title */}
          <BSNavbar.Brand as={NavLink} to="/" onClick={closeMenu} className="brand-container">
            <div className="brand-logo-wrap">
              <img src={logoImg} alt="GrowthNest Tech Solution" className="brand-logo-img" />
            </div>
            <div className="brand-text-wrap">
              <span className="brand-title">Growth<span className="text-amber-glow">Nest</span></span>
              <span className="brand-tagline">Tech Solution</span>
            </div>
          </BSNavbar.Brand>

          {/* Mobile Toggle Button */}
          <BSNavbar.Toggle 
            aria-controls="main-navbar" 
            aria-label="Toggle navigation" 
            className="corporate-toggle"
          >
            <span className="toggle-line"></span>
            <span className="toggle-line"></span>
            <span className="toggle-line"></span>
          </BSNavbar.Toggle>

          {/* Navbar Menu */}
          <BSNavbar.Collapse id="main-navbar">
            <Nav className="mx-auto text-center gap-1 gap-xl-2 my-2 my-lg-0 align-items-center">
              <Navitem path="/" name="Home" onNavClick={closeMenu} />
              <Navitem path="/service" name="Services" onNavClick={closeMenu} />
              <Navitem path="/about" name="About" onNavClick={closeMenu} />
              <Navitem path="/it-project" name="IT" onNavClick={closeMenu} />
              <Navitem path="/non-it-work" name="Non IT" onNavClick={closeMenu} />
              <Navitem path="/it-career" name="Job Seeker" onNavClick={closeMenu} />
              <Navitem path="/faq" name="FAQ" onNavClick={closeMenu} />
            </Nav>

            {/* Action Button: White Pill Contact Me */}
            <div className="d-flex align-items-center justify-content-center mt-3 mt-lg-0">
              <NavLink 
                to="/getintouch" 
                onClick={closeMenu} 
                className="pinterest-nav-btn text-decoration-none"
              >
                <span>Contact Us</span>
                <span className="nav-btn-arrow-wrap">
                  <FaArrowRight size={10} />
                </span>
              </NavLink>
            </div>
          </BSNavbar.Collapse>
        </Container>
      </BSNavbar>
    </header>
  );
};

export default Navbar;
