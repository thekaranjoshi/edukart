import React from "react";
import { BiRupee } from "react-icons/bi";
import { Link } from "react-router";
import Card from "../UI/Card";
import "./style.css";

const ProductGrid = ({ products }) => (
  <Card className="caGrid">
    {products.map((product) => (
      <div className="caContainer" key={product._id}>
        <Link to={`/${product.slug}/${product._id}/p`}>
          <div className="caImgContainer">
            <img src={product.productPictures[0]?.img} alt={product.name} />
          </div>
          <div className="caProductName">{product.name}</div>
          <div className="caProductPrice">
            <BiRupee />
            {product.price.toLocaleString("en-IN")}
          </div>
        </Link>
      </div>
    ))}
  </Card>
);

export default ProductGrid;
