import React from 'react';
import './style.css';
import {Navbar,Container,Nav,Form,FormControl,Button} from 'react-bootstrap';

/**
* @author
* @function Footer
**/

const Footer = (props) => {
  return(
    <div>
      <Navbar bg="primary" variant="dark" fixed="bottom">
        <Navbar.Brand>Made By Karan Joshi</Navbar.Brand>
      </Navbar>
    </div>
   )

 }

export default Footer