import React from 'react';
import { Link } from 'react-router';
import { adminUrl } from '../../urlConfig';
import './style.css';

/**
* @author
* @function Footer
**/

const Footer = () => {
  return(
    <footer className="siteFooter">
      <div className="footerInner">
        <div>
          <div className="footerBrand">
            <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="" />
            EduKart
          </div>
          <p>A student store built with the MERN stack. All products are invented.</p>
        </div>
        <nav className="footerLinks" aria-label="Footer">
          <Link to="/">Home</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/account/orders">Orders</Link>
          <a href={adminUrl} target="_blank" rel="noreferrer">Admin dashboard</a>
        </nav>
      </div>
      <div className="footerCredit">Made By Karan Joshi</div>
    </footer>
   )

 }

export default Footer
