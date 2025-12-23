import React from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';
export default function Navbar() {
    return(
    
        <div>
                <nav className="navbar navbar-expand-lg navbar-light bg-light customNav shadow-sm">
                    <div className="container-fluid">
                        <Link className="navbar-brand brand" to="/">
                        <img src="/media/images/logo.svg" alt="" width="30" height="24" className="d-inline-block align-text-top" style={{
                            display: 'flex',
                            justifyContent: 'center',
                            width: '7rem'
                        }}/>
                        </Link>

                         <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>


                        <div className="collapse navbar-collapse navlinks" id="navbarNav">
                            <ul className="navbar-nav ms-auto">
                                <li className="nav-item each-link">
                                <Link className="nav-link " to="/signup">Signup</Link>
                                </li>
                                <li className="nav-item each-link">
                                <Link className="nav-link" to="/about">About</Link>
                                </li>
                                <li className="nav-item each-link">
                                <Link className="nav-link" to="/products">Products</Link>
                                </li>
                                <li className="nav-item each-link">
                                <Link className="nav-link" to="/pricing">Pricing</Link>
                                </li>
                                <li className="nav-item each-link">
                                <Link className="nav-link" to="/support">Support</Link>
                                </li>

                                <li>
                                <i class="fa-solid fa-bars" style={{marginTop:'0.9rem'}}></i>
                                </li>
                                
                            
                            </ul>
                        </div>
                    </div>
                    
                </nav>
          
        </div>
       
    )
}