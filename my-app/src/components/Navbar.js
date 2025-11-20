import React from 'react';

export default function Navbar(props) {
  return (
    <>
      <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
        <div className="container-fluid">
          <a className="navbar-brand" href="/">Navbar</a>

          <button
            className="navbar-toggler"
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
                <a className="nav-link" aria-current="page" href="/">Home</a>
              </li>

             

              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="/"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Dropdown
                </a>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="/">Item 1</a></li>
                  <li><a className="dropdown-item" href="/">Item 2</a></li>
                  <li><a className="dropdown-item" href="/">Item 3</a></li>
                </ul>
              </li>

            </ul>

            {/* Dark Mode Switch */}
            <div className={`form-check form-switch text-${props.mode === 'light' ? 'dark' : 'light'}`}>
              <input 
                className="form-check-input" 
                onClick={props.togglemode} 
                type="checkbox" 
                role="switch" 
                id="switchCheckDefault"
              />
              <label className="form-check-label" htmlFor="switchCheckDefault">
                Enable {props.mode === 'light' ? 'Dark' : 'Light'} Mode
              </label>
            </div>

          </div>
        </div>
      </nav>
    </>
  );
}
