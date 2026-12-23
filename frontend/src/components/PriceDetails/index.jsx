import React from "react";
import Card from "../../components/UI/Card";
import { formatPrice } from "../../helpers/format";
import "./style.css";

/**
 * @author
 * @function PriceDetails
 **/

const PriceDetails = (props) => {
  const total = formatPrice(props.totalPrice);
  return (
    <div className="priceDetails">
      <Card headerLeft={"Price Details"}>
        <div className="priceRows">
          <div className="priceRow">
            <div>Price ({props.totalItem} {props.totalItem === 1 ? "item" : "items"})</div>
            <div>{total}</div>
          </div>
          <div className="priceRow">
            <div>Delivery Charges</div>
            <div className="priceFree">FREE</div>
          </div>
          <div className="priceRow priceTotal">
            <div>Total Amount</div>
            <div>{total}</div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default PriceDetails;
