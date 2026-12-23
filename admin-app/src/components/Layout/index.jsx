import React from 'react';
import Header from '../Header';
import DemoNotice from '../DemoNotice';
import { Container, Row, Col } from 'react-bootstrap';
import { NavLink } from 'react-router';
import { IoIosHome, IoIosBrowsers, IoIosList, IoIosPricetags, IoIosCart } from 'react-icons/io';
import './style.css';

/**
* @author
* @function Layout
**/

const Layout = (props) => {
  return(
    <>
       <Header />
       {
         props.sidebar ?
         <Container fluid>
          <Row>
            <Col md={2} className="sidebar">
              <ul>
                <li><NavLink end to={`/`}><IoIosHome /> Home</NavLink></li>
                <li><NavLink to={`/page`}><IoIosBrowsers /> Page</NavLink></li>
                <li><NavLink to={`/category`}><IoIosList /> Category</NavLink></li>
                <li><NavLink to={`/products`}><IoIosPricetags /> Products</NavLink></li>
                <li><NavLink to={`/orders`}><IoIosCart /> Orders</NavLink></li>
              </ul>
            </Col>
            <Col md={{ span: 10, offset: 2 }} className="content">
              <DemoNotice />
              {props.children}
            </Col>
          </Row>
        </Container>
        :
        <div className="content">
          <DemoNotice />
          {props.children}
        </div>
       }
    </>
   )

 }

export default Layout;
