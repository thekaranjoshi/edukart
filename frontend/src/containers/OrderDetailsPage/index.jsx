import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router";
import { getOrder } from "../../actions";
import Layout from "../../components/Layout";
import Card from "../../components/UI/Card";
import Price from "../../components/UI/Price";
import { formatAddress, formatDate, formatPrice } from "../../helpers/format";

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
        <Card style={{ marginBottom: 12 }}>
          <div className="delAdrContainer">
            <div className="delAdrDetails">
              <div className="delTitle">Delivery Address</div>
              {address ? (
                <>
                  <div className="delName">{address.name}</div>
                  <div className="delAddress">{formatAddress(address)}</div>
                  <div className="delPhoneNumber">Phone number {address.mobileNumber}</div>
                </>
              ) : (
                <div className="delAddress">Address no longer saved</div>
              )}
            </div>
            <div className="delMoreActionContainer">
              <div className="delTitle">Order</div>
              <div className="delName">{orderDetails.orderId}</div>
              <div className="delAddress">Total {formatPrice(orderDetails.totalAmount)} (cash on delivery)</div>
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
            {orderDetails.orderStatus[3]?.isCompleted && (
              <div className="statusPill">Delivered on {formatDate(orderDetails.orderStatus[3].date)}</div>
            )}
          </Card>
        ))}
      </div>
    </Layout>
  );
};

export default OrderDetailsPage;
