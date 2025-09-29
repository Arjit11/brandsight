import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./compo.css";
import { useAuth } from "../context/AuthContext"; // Firebase auth context
import { logoutUser } from "../auth"; // Logout function from auth.js

const Header = () => {
  const [isVisible, setIsVisible] = useState(true); 
  const [isNavbarVisible, setIsNavbarVisible] = useState(true); 

  const { user } = useAuth(); // Get current user

  const handleClose = (event) => {
    event.stopPropagation(); 
    setIsVisible(false);
    setTimeout(() => setIsVisible(false), 500); 
  };

  useEffect(() => {
    var Tawk_API = Tawk_API || {};
    var Tawk_LoadStart = new Date();

    (function () {
      var s1 = document.createElement("script");
      s1.async = true;
      s1.src = "https://embed.tawk.to/6375ce5bdaff0e1306d7da5e/1gi22s6j7";
      s1.charset = "UTF-8";
      s1.setAttribute("crossorigin", "*");
      var s0 = document.getElementsByTagName("script")[0];
      s0.parentNode.insertBefore(s1, s0);
    })();
  }, []);

  return (
    <>
      {/* Announcement Bar */}
      {isVisible && (
        <div className={`announcement-bar ${!isVisible ? "hidden" : ""}`}>
          🎉 83% of Our Clients Hit Their Q3 Goals - It All Starts With a
          Marketing Plan 🎉
          <span className="close-announcement" onClick={handleClose}>
            &times;
          </span>
        </div>
      )}

      {/* Navbar */}
      {isNavbarVisible && (
        <nav className="navbar navbar-expand-sm">
          <a className="navbar-brand" href="/">
            <img
              src="https://adsyzygy.com/img/webp/logo.jpg"
              alt="Logo"
              width="150"
              height="50"
              className="logo-img"
              style={{ cursor: "pointer" }}
            />
          </a>

          <div id="navbarNav" className="ml-auto">
            <ul className="navbar-nav d-flex align-items-center">
              <li className="nav-item">
                <a className="nav-link" href="">
                  Digital Marketing
                </a>
              </li>

              {/* Auth Button */}
              <li className="nav-item">
                {user ? (
                  <button
                    onClick={logoutUser}
                    className="btn btn-outline-danger ml-3"
                  >
                    Sign Out
                  </button>
                ) : (
                  <a href="/" className="btn btn-outline-primary ml-3">
                    Sign In
                  </a>
                )}
              </li>
            </ul>
          </div>
        </nav>
      )}
    </>
  );
};

export default Header;
