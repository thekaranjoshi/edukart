import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router";
import { addOrder, getAddress, getCartItems, login } from "../../actions";
import Layout from "../../components/Layout";
import {
  Anchor,
  MaterialButton,
  MaterialInput,
} from "../../components/MaterialUI";
import PriceDetails from "../../components/PriceDetails";
import Card from "../../components/UI/Card";
import CartPage from "../CartPage";
import AddressForm from "./AddressForm";
import { cartTotals } from "../../helpers/cartTotals";
import { formatAddress } from "../../helpers/format";
import { isDemo } from "../../urlConfig";
import { DEMO_ACCOUNTS } from "../../../../shared/demo/accounts.js";

import "./style.css";

/**
 * @author
 * @function CheckoutPage
 **/

const CheckoutStep = (props) => {
  return (
    <div className="checkoutStep">
      <div
        onClick={props.onClick}
        className={`checkoutHeader ${props.active ? "active" : ""}`}
        style={props.onClick ? { cursor: "pointer" } : undefined}
      >
        <div>
          <span className="stepNumber">{props.stepNumber}</span>
          <span className="stepTitle">{props.title}</span>
        </div>
      </div>
      {props.body && props.body}
    </div>
  );
};

const CheckoutLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const error = useSelector((state) => state.auth.error);
  const dispatch = useDispatch();

  return (
    <form
      className="checkoutLogin"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        dispatch(login({ email, password }));
      }}
    >
      <MaterialInput type="email" label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <MaterialInput type="password" label="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      {error && <div className="formError">{error}</div>}
      <MaterialButton type="submit" title="LOGIN" style={{ margin: "20px 0 0" }} />
      {isDemo && (
        <button
          type="button"
          className="linkButton"
          style={{ marginTop: 10 }}
          onClick={() => dispatch(login(DEMO_ACCOUNTS.shopper))}
        >
          Log in with the demo account
        </button>
      )}
    </form>
  );
};

const Address = ({
  adr,
  selectAddress,
  enableAddressEditForm,
  confirmDeliveryAddress,
  onAddressSubmit,
}) => {
  return (
    <div className="flexRow addressContainer">
      <div>
        <input name="address" checked={adr.selected} onChange={() => selectAddress(adr)} type="radio" aria-label={`Deliver to ${adr.name}`} />
      </div>
      <div className="flexRow sb addressinfo">
        {!adr.edit ? (
          <div style={{ width: "100%" }} onClick={() => selectAddress(adr)}>
            <div className="addressDetail">
              <div>
                <span className="addressName">{adr.name}</span>
                <span className="addressType">{adr.addressType}</span>
                <span className="addressMobileNumber">{adr.mobileNumber}</span>
              </div>
              {adr.selected && (
                <Anchor
                  name="EDIT"
                  onClick={() => enableAddressEditForm(adr)}
                  style={{ fontWeight: "700", color: "var(--brand)" }}
                />
              )}
            </div>
            <div className="fullAddress">{formatAddress(adr)}</div>
            {adr.selected && (
              <MaterialButton
                title="DELIVER HERE"
                onClick={() => confirmDeliveryAddress(adr)}
                style={{ width: "200px", margin: "10px 0" }}
              />
            )}
          </div>
        ) : (
          <AddressForm withoutLayout={true} onSubmitForm={onAddressSubmit} initialData={adr} />
        )}
      </div>
    </div>
  );
};

const CheckoutPage = () => {
  const user = useSelector((state) => state.user);
  const auth = useSelector((state) => state.auth);
  const [newAddress, setNewAddress] = useState(false);
  const [address, setAddress] = useState([]);
  const [confirmAddress, setConfirmAddress] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [orderSummary, setOrderSummary] = useState(false);
  const [orderConfirmation, setOrderConfirmation] = useState(false);
  const [paymentOption, setPaymentOption] = useState(false);
  const [placing, setPlacing] = useState(false);
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const empty = Object.keys(cart.cartItems).length === 0;

  const onAddressSubmit = (addr) => {
    setSelectedAddress(addr);
    setConfirmAddress(true);
    setOrderSummary(true);
  };

  const selectAddress = (addr) => {
    setAddress((list) => list.map((adr) => ({ ...adr, selected: adr._id === addr._id })));
  };

  const enableAddressEditForm = (addr) => {
    setAddress((list) => list.map((adr) => ({ ...adr, edit: adr._id === addr._id })));
  };

  const userOrderConfirmation = () => {
    setOrderConfirmation(true);
    setOrderSummary(false);
    setPaymentOption(true);
  };

  const onConfirmOrder = async () => {
    // prices are worked out by the server
    const items = Object.values(cart.cartItems).map((item) => ({ productId: item._id, purchasedQty: item.qty }));
    setPlacing(true);
    const order = await dispatch(addOrder({ addressId: selectedAddress._id, items }));
    setPlacing(false);
    if (order) navigate(`/order_details/${order._id}`);
  };

  useEffect(() => {
    if (auth.authenticate) {
      dispatch(getAddress());
      dispatch(getCartItems());
    }
  }, [auth.authenticate]);

  useEffect(() => {
    setAddress(user.address.map((adr) => ({ ...adr, selected: false, edit: false })));
  }, [user.address]);

  return (
    <Layout>
      <div className="cartContainer">
        <div className="checkoutContainer">
          {empty && (
            <div className="checkoutStep emptyState">
              Your cart is empty. <Link to="/">Continue shopping</Link>
            </div>
          )}
          {/* check if user logged in or not */}
          <CheckoutStep
            stepNumber={"1"}
            title={"LOGIN"}
            active={!auth.authenticate}
            body={
              auth.authenticate ? (
                <div className="loggedInId">
                  <span style={{ fontWeight: 500 }}>{auth.user.fullName}</span>
                  <span style={{ margin: "0 5px" }}>{auth.user.email}</span>
                </div>
              ) : (
                <CheckoutLogin />
              )
            }
          />
          <CheckoutStep
            stepNumber={"2"}
            title={"DELIVERY ADDRESS"}
            active={!confirmAddress && auth.authenticate}
            body={
              <>
                {confirmAddress ? (
                  <div className="stepCompleted">
                    <b>{selectedAddress.name}</b> {formatAddress(selectedAddress)}
                  </div>
                ) : (
                  auth.authenticate &&
                  address.map((adr) => (
                    <Address
                      key={adr._id}
                      selectAddress={selectAddress}
                      enableAddressEditForm={enableAddressEditForm}
                      confirmDeliveryAddress={onAddressSubmit}
                      onAddressSubmit={onAddressSubmit}
                      adr={adr}
                    />
                  ))
                )}
              </>
            }
          />

          {/* AddressForm */}
          {confirmAddress || !auth.authenticate ? null : newAddress ? (
            <AddressForm onSubmitForm={onAddressSubmit} />
          ) : (
            <CheckoutStep
              stepNumber={"+"}
              title={"ADD NEW ADDRESS"}
              active={false}
              onClick={() => setNewAddress(true)}
            />
          )}

          <CheckoutStep
            stepNumber={"3"}
            title={"ORDER SUMMARY"}
            active={orderSummary}
            body={
              orderSummary ? (
                <CartPage onlyCartItems={true} />
              ) : orderConfirmation ? (
                <div className="stepCompleted">
                  {Object.keys(cart.cartItems).length} {Object.keys(cart.cartItems).length === 1 ? "product" : "products"}
                </div>
              ) : null
            }
          />

          {orderSummary && !empty && (
            <Card style={{ margin: "10px 0" }}>
              <div className="summaryBar">
                <p style={{ fontSize: "12px", margin: 0 }}>
                  Ordering as <strong>{auth.user.email}</strong>
                </p>
                <MaterialButton title="CONTINUE" onClick={userOrderConfirmation} style={{ width: "200px" }} />
              </div>
            </Card>
          )}

          <CheckoutStep
            stepNumber={"4"}
            title={"PAYMENT OPTIONS"}
            active={paymentOption}
            body={
              paymentOption && (
                <div>
                  <label className="flexRow" style={{ alignItems: "center", gap: 8, padding: "20px" }}>
                    <input type="radio" name="paymentOption" value="cod" defaultChecked />
                    <span>Cash on delivery (the only payment option)</span>
                  </label>
                  {user.error && <div className="formError" style={{ padding: "0 20px" }}>{user.error}</div>}
                  <MaterialButton
                    title="CONFIRM ORDER"
                    onClick={onConfirmOrder}
                    disabled={placing || empty}
                    style={{ width: "200px", margin: "0 0 20px 20px" }}
                  />
                </div>
              )
            }
          />
        </div>

        {/* Price Component */}
        {!empty && <PriceDetails {...cartTotals(cart.cartItems)} />}
      </div>
    </Layout>
  );
};

export default CheckoutPage;
