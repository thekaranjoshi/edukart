import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateOrder } from "../../actions";
import Layout from "../../components/Layout";
import Card from "../../components/UI/Card";
import formatDate from "../../helpers/formatDate";
import { Alert } from "react-bootstrap";

import "./style.css";

/**
 * @author
 * @function Orders
 **/

const Orders = () => {
  const order = useSelector((state) => state.order);
  const [types, setTypes] = useState({});
  const dispatch = useDispatch();

  const onOrderUpdate = (orderId) => {
    if (!types[orderId]) return;
    dispatch(updateOrder({ orderId, type: types[orderId] }));
    setTypes((current) => ({ ...current, [orderId]: "" }));
  };

  return (
    <Layout sidebar>
      <div className="pageHeader">
        <h3>Orders</h3>
      </div>
      {order.error && <Alert variant="danger">{order.error}</Alert>}
      {order.orders.length === 0 && <div className="panel"><p className="emptyNote">No orders yet.</p></div>}
      {order.orders.map((orderItem) => (
        <Card
          className="card orderPanel"
          key={orderItem._id}
          headerLeft={orderItem.orderId}
          headerRight={<span className="statusPill">{orderItem.orderStatus.filter((s) => s.isCompleted).pop()?.type}</span>}
        >
          <div className="orderSummary">
            <div>
              <div className="title">Items</div>
              {orderItem.items.map((item, index) => (
                <div className="value" key={index}>
                  {item.productId?.name || "Removed product"} × {item.purchasedQty}
                </div>
              ))}
            </div>
            <div>
              <span className="title">Total Price</span>
              <br />
              <span className="value">₹{orderItem.totalAmount.toLocaleString("en-IN")}</span>
            </div>
            <div>
              <span className="title">Payment Type</span> <br />
              <span className="value">
                {orderItem.paymentType === "cod" ? "Cash on delivery" : orderItem.paymentType}
              </span>
            </div>
            <div>
              <span className="title">Payment Status</span> <br />
              <span className="value">{orderItem.paymentStatus}</span>
            </div>
          </div>
          <div className="orderActions">
            <div className="orderTrackBox">
              <div className="orderTrack">
                {orderItem.orderStatus.map((status) => (
                  <div key={status.type} className={`orderStatus ${status.isCompleted ? "active" : ""}`}>
                    <div className={`point ${status.isCompleted ? "active" : ""}`}></div>
                    <div className="orderInfo">
                      <div className="status">{status.type}</div>
                      <div className="date">{formatDate(status.date)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* select input to apply order action */}
            <select
              className="form-select form-select-sm statusSelect"
              aria-label="Next status"
              value={types[orderItem._id] || ""}
              onChange={(e) => setTypes((current) => ({ ...current, [orderItem._id]: e.target.value }))}
            >
              <option value={""}>select status</option>
              {orderItem.orderStatus
                .filter((status) => !status.isCompleted)
                .map((status) => (
                  <option key={status.type} value={status.type}>
                    {status.type}
                  </option>
                ))}
            </select>
            {/* button to confirm action */}
            <button type="button" className="btn btn-dark btn-sm" onClick={() => onOrderUpdate(orderItem._id)}>
              Confirm
            </button>
          </div>
        </Card>
      ))}
    </Layout>
  );
};

export default Orders;
