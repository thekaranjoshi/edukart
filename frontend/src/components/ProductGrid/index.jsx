import React from "react";
import { Link } from "react-router";
import { formatPrice } from "../../helpers/format";
import "./style.css";

const ProductGrid = ({ products }) => (
  <div className="caGrid">
    {products.map((product) => (
      <div className="caContainer" key={product._id}>
        <Link to={`/${product.slug}/${product._id}/p`}>
          <div className="caImgContainer">
            <img src={product.productPictures[0]?.img} alt={product.name} />
          </div>
          <div className="caProductName">{product.name}</div>
          <div className="caProductPrice">{formatPrice(product.price)}</div>
        </Link>
      </div>
    ))}
  </div>
);

export default ProductGrid;
