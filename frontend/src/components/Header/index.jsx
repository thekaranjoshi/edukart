import React, { useEffect, useState } from "react";
import "./style.css";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router";
import { IoIosArrowDown, IoIosSearch } from "react-icons/io";
import {
  Modal,
  MaterialInput,
  MaterialButton,
  DropdownMenu,
} from "../MaterialUI";
import { useDispatch, useSelector } from "react-redux";
import { clearAuthMessages, login, signout, signup as _signup } from "../../actions";
import Cart from "../UI/Cart";
import { adminUrl, isDemo } from "../../urlConfig";
import { DEMO_ACCOUNTS } from "../../../../shared/demo/accounts.js";

/**
 * @author
 * @function Header
 **/

const Header = () => {
  const [loginModal, setLoginModal] = useState(false);
  const [signup, setSignup] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const auth = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  // state cart value
  const cart = useSelector((state) => state.cart);

  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const searched = pathname === "/search" ? searchParams.get("q") || "" : "";
  const [search, setSearch] = useState(searched);

  useEffect(() => {
    setSearch(searched);
  }, [searched]);

  const submitSearch = (e) => {
    e.preventDefault();
    const q = search.trim();
    if (!q) return;
    document.activeElement?.blur(); // hides the on-screen keyboard
    navigate(`/search?${new URLSearchParams({ q })}`);
  };

  const userSignup = async () => {
    const user = { firstName, lastName, email, password };
    const created = await dispatch(_signup(user));
    if (created) setSignup(false);
  };

  const userLogin = (e) => {
    e.preventDefault();
    if (signup) {
      userSignup();
    } else {
      dispatch(login({ email, password }));
    }
  };

  const openLogin = (register) => {
    document.activeElement?.blur(); // closes the dropdown on touch screens
    dispatch(clearAuthMessages());
    setSignup(register);
    setLoginModal(true);
  };

  const logout = () => {
    dispatch(signout());
  };

  useEffect(() => {
    if (auth.authenticate) {
      setLoginModal(false);
    }
  }, [auth.authenticate]);

  const renderLoggedInMenu = () => {
    return (
      <DropdownMenu
        menu={<button type="button" className="fullName">{auth.user.fullName}</button>}
        menus={[
          { label: "Orders", href: `/account/orders` },
          { label: "Logout", onClick: logout },
        ]}
      />
    );
  };

  const renderNonLoggedInMenu = () => {
    return (
      <DropdownMenu
        menu={
          <button type="button" className="loginButton" onClick={() => openLogin(false)}>
            Login
          </button>
        }
        menus={[{ label: "Orders", onClick: () => openLogin(false) }]}
        firstMenu={
          <div className="firstmenu">
            <span>New Customer?</span>
            <button type="button" className="linkButton" onClick={() => openLogin(true)}>
              Sign Up
            </button>
          </div>
        }
      />
    );
  };

  return (
    <div className="header">
      <Modal visible={loginModal} onClose={() => setLoginModal(false)}>
        <div className="authContainer">
          <div className="authRow">
            <div className="leftspace">
              <h2>{signup ? "Register" : "Login"}</h2>
              <p>Get access to your Orders and Cart</p>
            </div>
            <div className="rightspace">
              <form className="loginInputContainer" onSubmit={userLogin} noValidate>
                {auth.error && <div className="formError">{auth.error}</div>}
                {auth.message && <div className="formMessage">{auth.message}</div>}
                {signup && (
                  <MaterialInput
                    type="text"
                    label="First Name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                )}
                {signup && (
                  <MaterialInput
                    type="text"
                    label="Last Name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                )}

                <MaterialInput
                  type="email"
                  label="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <MaterialInput
                  type="password"
                  label="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <MaterialButton
                  type="submit"
                  title={signup ? "Register" : "Login"}
                  style={{ margin: "30px 0 12px 0" }}
                />
                {isDemo && !signup && (
                  <div className="demoAccount">
                    <div>
                      Demo account: <b>{DEMO_ACCOUNTS.shopper.email}</b> / <b>{DEMO_ACCOUNTS.shopper.password}</b>
                    </div>
                    <button
                      type="button"
                      className="linkButton"
                      onClick={() => {
                        setEmail(DEMO_ACCOUNTS.shopper.email);
                        setPassword(DEMO_ACCOUNTS.shopper.password);
                      }}
                    >
                      Use demo account
                    </button>
                  </div>
                )}
                {isDemo && signup && <div className="demoAccount">Demo only: do not use a real password.</div>}
                <button type="button" className="linkButton" onClick={() => {
                  dispatch(clearAuthMessages());
                  setSignup(!signup);
                }}>
                  {signup ? "Already registered? Login" : "New here? Create an account"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </Modal>
      <div className="subHeader">
        {/* Logo  */}
        <div className="logo">
          <h1 className="logo-text">
            <Link to="/" className="Edukart">
              <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="" className="logoimage" />
              EduKart
            </Link>
          </h1>
        </div>
        {/* logo ends here */}

        {/* search component */}
        <div className="searchWrapper">
          <form className="searchInputContainer" role="search" onSubmit={submitSearch}>
            <input
              type="search"
              className="searchInput"
              placeholder="Search for products and categories"
              aria-label="Search"
              maxLength={60}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="submit" className="searchIconContainer" aria-label="Submit search">
              <IoIosSearch />
            </button>
          </form>
        </div>
        {/* search component ends here */}

        {/* right side menu */}
        <div className="rightMenu">
          {auth.authenticate ? renderLoggedInMenu() : renderNonLoggedInMenu()}
          <DropdownMenu
            menu={
              <button type="button" className="more">
                <span>More</span>
                <IoIosArrowDown />
              </button>
            }
            menus={[{ label: "Admin dashboard", href: adminUrl, external: true }]}
          />
          <div>
            <Link to="/cart" className="cart">
              <Cart count={Object.keys(cart.cartItems).length} />
              <span className="cartLabel">Cart</span>
            </Link>
          </div>
        </div>
        {/* right side menu ends here */}
      </div>
    </div>
  );
};

export default Header;
