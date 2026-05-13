import React, { useContext, useEffect, useState } from "react";
import logo from "../assets/quickkart_logo.svg";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ThemeContext } from "../context/ThemeProvider";
import { FaToggleOff } from "react-icons/fa";
import { FaToggleOn } from "react-icons/fa";
import { CartContext } from "../context/CartProvider";

const Navbar = () => {
  const { theme, ToggleBtn } = useContext(ThemeContext);
  const [user, setUser] = useState(() => {
    try {
      const data = localStorage.getItem("user");
      if (!data || data === "undefined") return null;
      return JSON.parse(data);
    } catch {
      return null;
    }
  });
  const navigate = useNavigate();
  const location = useLocation();

  const { state, dispatch } = useContext(CartContext);

  useEffect(() => {
    try {
      const data = localStorage.getItem("user");
      if (!data || data === "undefined") {
        setUser(null);
      } else {
        setUser(JSON.parse(data));
      }
    } catch {
      setUser(null);
    }
  }, [location]);

  function handleLogout(e) {
    e.preventDefault();
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  }
  return (
    <>
      <nav
        className={`navbar navbar-expand-lg  fixed-top border-bottom ${theme == "light" ? "navbar-light bg-light " : "navbar-dark bg-dark text-light"}`}
      >
        <div className="container-fluid">
          <a className="navbar-brand logo">
            <i className="fa-solid fa-cart-shopping"></i>
            Shop<span>now</span>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/product">
                  Products
                </Link>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Categories
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link ">Details</a>
              </li>
              <li className="nav-item">
                <a className="nav-link ">About Us</a>
              </li>
            </ul>
            <div className="d-flex" role="search">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />

              <button className={`btn ${theme == 'light' ? 'text-dark' : 'text-light'}`} type="submit">
                <i className="fa-solid fa-circle-user text-font"></i>
              </button>

              <Link className={`btn ${theme == 'light' ? 'text-dark' : 'text-light'} me-2`} to="/addcart" >
                <i className="fa-solid fa-cart-shopping text-font"><sup>
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {state.cart.length}
                  </span>
                </sup></i>
              </Link>

              <button className={`me-3 border border-none ${theme == 'light' ? 'bg-light rounded' : 'bg-dark text-light border border-none rounded'}`} onClick={ToggleBtn}>{theme === 'light' ? <FaToggleOn className=""></FaToggleOn> : <FaToggleOff />}</button>

              {user ? (
                <button className="btn btn-danger" onClick={handleLogout}>
                  Logout
                </button>
              ) : (
                <Link className="btn btn-success" to="/login">
                  Login
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
