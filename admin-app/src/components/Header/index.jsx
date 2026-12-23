import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { signout } from "../../actions";
import { shopUrl } from "../../urlConfig";
import "./index.css"

/**
 * @author
 * @function Header
 **/

const Header = () => {
  const auth = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const logout = () => {
    dispatch(signout());
  };

  const renderLoggedInLinks = () => {
    return (
      <Nav>
        <button type="button" className="nav-link signout" onClick={logout}>
          Signout
        </button>
        <div className="navbar-brand">{auth.user.fullName}</div>
      </Nav>
    );
  };

  return (
    <Navbar collapseOnSelect fixed="top" expand="lg" bg="dark" data-bs-theme="dark" style={{ zIndex: 1030 }}>
      <Container fluid>
        <Link to="/" className="navbar-brand">
          Admin Dashboard
        </Link>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href={shopUrl}>Open shop</Nav.Link>
          </Nav>
          {auth.authenticate && renderLoggedInLinks()}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
