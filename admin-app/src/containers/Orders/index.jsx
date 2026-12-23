import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateOrder } from "../../actions";
import Layout from "../../components/Layout";
import Card from "../../components/UI/Card";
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

  const formatDate = (date) => {
    if (date) {
      const d = new Date(date);
      return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
    }
    return "";
  };

  return (
    <Layout sidebar>
      <h3>Orders</h3>
      {order.error && <Alert variant="danger">{order.error}</Alert>}
      {order.orders.length === 0 && <p>No orders yet.</p>}
      {order.orders.map((orderItem) => (
        <Card style={{ margin: "10px 0" }} key={orderItem._id} headerLeft={orderItem.orderId}>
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
              <span className="value">₹{orderItem.totalAmount}</span>
            </div>
            <div>
              <span className="title">Payment Type</span> <br />
              <span className="value">{orderItem.paymentType}</span>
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
              confirm
            </button>
          </div>
        </Card>
      ))}
    </Layout>
  );
};

export default Orders;
