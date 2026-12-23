import React from 'react';
import './style.css';
import { Navbar } from 'react-bootstrap';

/**
* @author
* @function Footer
**/

const Footer = () => {
  return(
    <div>
      <Navbar bg="primary" data-bs-theme="dark" fixed="bottom" className="px-3">
        <Navbar.Brand>Made By Karan Joshi</Navbar.Brand>
      </Navbar>
    </div>
   )

 }

export default Footer
