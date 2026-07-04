import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("zerodha_token");
    setIsLoggedIn(Boolean(token));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("zerodha_token");
    localStorage.removeItem("zerodha_user");
    setIsLoggedIn(false);
  };

  return (
    <nav className="navbar navbar-expand-lg border-bottom" style={{ backgroundColor: "#FFF" }}>
      <div className="container py-2">
        <Link className="navbar-brand me-4" to="/">
          <img src="/media/images/logo.svg" alt="Logo" style={{ width: "120px" }} />
        </Link>

        <div className="d-flex flex-grow-1 justify-content-end align-items-center gap-2 flex-wrap">
          <Link className="nav-link text-dark" to="/about">
            About
          </Link>
          <Link className="nav-link text-dark" to="/products">
            Product
          </Link>
          <Link className="nav-link text-dark" to="/pricing">
            Pricing
          </Link>
          <Link className="nav-link text-dark" to="/support">
            Support
          </Link>

          <a className="nav-link text-dark" href="/dashboard/">
            Dashboard
          </a>

          {isLoggedIn ? (
            <button className="nav-link text-dark border-0 bg-transparent p-0" onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <>
              <a className="nav-link text-dark" href="#/login">
                Login
              </a>
              <a className="nav-link text-dark" href="#/signup">
                Sign Up
              </a>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
