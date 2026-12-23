import React from "react";
import Card from "../../components/UI/Card";
import "./style.css";

/**
 * @author
 * @function PriceDetails
 **/

const PriceDetails = (props) => {
  const total = `₹${props.totalPrice.toLocaleString("en-IN")}`;
  return (
    <div className="priceDetails">
      <Card headerLeft={"Price Details"}>
        <div style={{ padding: "20px", boxSizing: "border-box" }}>
          <div className="flexRow sb" style={{ margin: "10px 0" }}>
            <div>Price ({props.totalItem} items)</div>
            <div>{total}</div>
          </div>
          <div className="flexRow sb" style={{ margin: "10px 0" }}>
            <div>Delivery Charges</div>
            <div>FREE</div>
          </div>
          <div className="flexRow sb" style={{ margin: "10px 0" }}>
            <div>Total Amount</div>
            <div>{total}</div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default PriceDetails;
