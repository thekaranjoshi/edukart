import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router";
import { getOrder } from "../../actions";
import Layout from "../../components/Layout";
import Card from "../../components/UI/Card";
import Price from "../../components/UI/Price";

import "./style.css";

/**
 * @author
 * @function OrderDetails
 **/

const OrderDetailsPage = () => {
  const dispatch = useDispatch();
  const { orderId } = useParams();
  const auth = useSelector((state) => state.auth);
  const { orderDetails, error } = useSelector((state) => state.user);

  useEffect(() => {
    if (auth.authenticate) {
      dispatch(getOrder({ orderId }));
    }
  }, [orderId, auth.authenticate]);

  const formatDate = (date) => {
    if (date) {
      const d = new Date(date);
      return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
    }
    return "";
  };

  const formatDate2 = (date) =>
    date ? new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "";

  if (orderDetails?._id !== orderId) {
    return (
      <Layout>
        <div className="emptyState">{auth.authenticate ? error || "Loading..." : "Please log in to see this order."}</div>
      </Layout>
    );
  }

  const { address } = orderDetails;

  return (
    <Layout>
      <div className="pageWidth">
        <Card style={{ margin: "10px 0" }}>
          <div className="delAdrContainer">
            <div className="delAdrDetails">
              <div className="delTitle">Delivery Address</div>
              {address ? (
                <>
                  <div className="delName">{address.name}</div>
                  <div className="delAddress">{address.address}</div>
                  <div className="delPhoneNumber">Phone number {address.mobileNumber}</div>
                </>
              ) : (
                <div className="delAddress">Address no longer saved</div>
              )}
            </div>
            <div className="delMoreActionContainer">
              <div className="delTitle">Order</div>
              <div className="delName">{orderDetails.orderId}</div>
              <div className="delAddress">Total ₹{orderDetails.totalAmount.toLocaleString("en-IN")} (cash on delivery)</div>
            </div>
          </div>
        </Card>

        {orderDetails.items.map((item, index) => (
          <Card className="delItemCard" key={index}>
            <div className="delItem">
              <div className="delItemImgContainer">
                <img src={item.productId?.productPictures?.[0]?.img} alt="" />
              </div>
              <div className="delItemText">
                <div className="delItemName">
                  {item.productId?.name || "Removed product"} × {item.purchasedQty}
                </div>
                <Price value={item.payablePrice} />
              </div>
            </div>
            <div className="delTrack">
              <div className="orderTrack">
                {orderDetails.orderStatus.map((status) => (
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
            <div style={{ fontWeight: "500", fontSize: 14 }}>
              {orderDetails.orderStatus[3]?.isCompleted &&
                `Delivered on ${formatDate2(orderDetails.orderStatus[3].date)}`}
            </div>
          </Card>
        ))}
      </div>
    </Layout>
  );
};

export default OrderDetailsPage;
