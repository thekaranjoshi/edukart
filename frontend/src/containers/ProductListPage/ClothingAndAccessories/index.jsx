import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProductsBySlug } from "../../../actions";
import Card from "../../../components/UI/Card";
import { BiRupee } from "react-icons/bi";
import { Link } from "react-router";

import "./style.css";

/**
 * @author
 * @function ClothingAndAccessories
 **/

// the plain product grid (the name is kept from the first version)
const ClothingAndAccessories = ({ slug }) => {
  const product = useSelector((state) => state.product);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getProductsBySlug(slug));
  }, [slug]);

  return (
    <div style={{ padding: "10px" }}>
      <Card className="caGrid">
        {product.products.length === 0 && <div className="emptyState">No products here yet.</div>}
        {product.products.map((product) => (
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
    </div>
  );
};

export default ClothingAndAccessories;
