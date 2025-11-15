

import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className="container">
      <nav
        className=" navbar fixed-top bg-body-tertiary "
        style={{ backgroundColor: "#e3f2fd" }}
        data-bs-theme="light"
      >
        <div className="container">
          <h1>LOGO</h1>
          <div
            className="nav"
            style={{ display: `flex`, justifyContent: `space-between` }}
          >
            <NavLink to="/">Home</NavLink>
            <NavLink to="/About">About</NavLink>
            <NavLink to="/Details">Details</NavLink>
            <select name=""  id="">
              <option value="uz">uz</option>
              <option value="en">en</option>
            </select>
            <button
              type="button"
              className="btn btn-primary position-relative"
            
            >
            
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
               
                <span className="visually-hidden">unread messages</span>
              </span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header