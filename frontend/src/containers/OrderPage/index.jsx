import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router";
import { getOrders } from "../../actions";
import Layout from "../../components/Layout";
import Card from "../../components/UI/Card";
import { IoIosArrowForward, IoIosFiling } from "react-icons/io";
import { formatPrice } from "../../helpers/format";

import "./style.css";
import { Breed } from "../../components/MaterialUI";

/**
 * @author
 * @function OrderPage
 **/

const OrderPage = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);
  const auth = useSelector((state) => state.auth);

  useEffect(() => {
    if (auth.authenticate) {
      dispatch(getOrders());
    }
  }, [auth.authenticate]);

  // the last step that has been reached
  const currentStatus = (order) => order.orderStatus?.filter((step) => step.isCompleted).pop()?.type;

  return (
    <Layout>
      <div className="pageWidth">
        <Breed
          breed={[
            { name: "Home", href: "/" },
            { name: "My Orders", href: "/account/orders" },
          ]}
          breedIcon={<IoIosArrowForward />}
        />
        <h2 className="pageTitle ordersTitle">My Orders</h2>
        {!auth.authenticate && <Card className="emptyState">Please log in to see your orders.</Card>}
        {auth.authenticate && user.orderFetching && user.orders.length === 0 && (
          <div className="emptyState"><span className="spinner" />Loading...</div>
        )}
        {auth.authenticate && !user.orderFetching && user.orders.length === 0 && (
          <Card className="emptyState">
            <IoIosFiling className="emptyIcon" />
            <p>You have no orders yet.</p>
            <div><Link to="/" className="buttonLink">Start shopping</Link></div>
          </Card>
        )}
        {auth.authenticate &&
          user.orders.map((order) =>
            order.items.map((item, index) => (
              <Card className="orderCard" key={`${order._id}-${index}`}>
                <Link to={`/order_details/${order._id}`} className="orderItemContainer">
                  <div className="orderImgContainer">
                    <img className="orderImg" src={item.productId?.productPictures?.[0]?.img} alt="" />
                  </div>
                  <div className="orderRow">
                    <div className="orderName">
                      {item.productId?.name || "Removed product"}
                      <div className="orderQty">Quantity {item.purchasedQty}</div>
                    </div>
                    <div className="orderPrice">{formatPrice(item.payablePrice)}</div>
                    <div className="orderPayment">
                      {currentStatus(order) && <span className="statusPill">{currentStatus(order)}</span>}
                      <div>Payment {order.paymentStatus}</div>
                    </div>
                  </div>
                </Link>
              </Card>
            ))
          )}
      </div>
    </Layout>
  );
};

export default OrderPage;
