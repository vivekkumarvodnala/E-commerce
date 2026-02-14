import { Link } from "react-router-dom";
import RoleNav from "./RoleNav";
import logo from "../images/kart.png";

const Header = () => {
  return (
    <div className="sticky-top">
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">
          <Link to="/" className="navbar-brand d-flex align-items-center">
            <img
              src={logo}
              width="40"
              height="40"
              className="d-inline-block align-top me-2"
              alt="Total Mart Logo"
            />
            <span className="fw-bold fs-4 text-gradient">Total Mart</span>
          </Link>

          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link to="/about" className="nav-link px-3" aria-current="page">
                  About Us
                </Link>
              </li>

              <li className="nav-item">
                <Link to="/contact" className="nav-link px-3" aria-current="page">
                  Contact Us
                </Link>
              </li>
            </ul>

            <RoleNav />
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Header;
