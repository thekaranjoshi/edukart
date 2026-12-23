import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router";
import { getOrders } from "../../actions";
import Layout from "../../components/Layout";
import Card from "../../components/UI/Card";
import { BiRupee } from "react-icons/bi";
import { IoIosArrowForward } from "react-icons/io";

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
        {!auth.authenticate && <Card className="emptyState">Please log in to see your orders.</Card>}
        {auth.authenticate && !user.orderFetching && user.orders.length === 0 && (
          <Card className="emptyState">You have no orders yet.</Card>
        )}
        {auth.authenticate &&
          user.orders.map((order) =>
            order.items.map((item, index) => (
              <Card style={{ display: "block", margin: "5px 0" }} key={`${order._id}-${index}`}>
                <Link to={`/order_details/${order._id}`} className="orderItemContainer">
                  <div className="orderImgContainer">
                    <img className="orderImg" src={item.productId?.productPictures?.[0]?.img} alt="" />
                  </div>
                  <div className="orderRow">
                    <div className="orderName">{item.productId?.name || "Removed product"}</div>
                    <div className="orderPrice">
                      <BiRupee />
                      {item.payablePrice}
                    </div>
                    <div className="orderPayment">Payment {order.paymentStatus}</div>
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
