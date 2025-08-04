import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <div>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid py-4 px-4" style={{ position: 'absolute', top: '0', zIndex: '1' }}>
                    <img width="150" height="38" src={"https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/site-logo-white.svg"} className="custom-logo astra-logo-svg" alt="Non-Profit Organization" decoding="async"></img>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0 bg-white py-2 px-3 my-4 fw-bold">
                            <li className="nav-item">
                                <Link className="nav-link" aria-current="page" to="/">Home Page</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/aboutus">About Us Section</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/volunteerform">Volunteer Form</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Navbar

