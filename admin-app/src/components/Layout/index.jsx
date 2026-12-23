import React from 'react';
import Header from '../Header';
import DemoNotice from '../DemoNotice';
import { Container, Row, Col } from 'react-bootstrap';
import { NavLink } from 'react-router';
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
                <li><NavLink end to={`/`}>Home</NavLink></li>
                <li><NavLink to={`/page`}>Page</NavLink></li>
                <li><NavLink to={`/category`}>Category</NavLink></li>
                <li><NavLink to={`/products`}>Products</NavLink></li>
                <li><NavLink to={`/orders`}>Orders</NavLink></li>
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
