import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProductsBySlug } from "../../../actions";
import { Link } from "react-router";
import Card from "../../../components/UI/Card";
import Price from "../../../components/UI/Price";

/**
 * @author
 * @function ProductStore
 **/

const ProductStore = ({ slug }) => {
  const product = useSelector((state) => state.product);
  const priceRange = product.priceRange;
  const dispatch = useDispatch();
  const name = slug.replace(/-[a-f0-9]{6}$/, "").replace(/-/g, " ");

  useEffect(() => {
    dispatch(getProductsBySlug(slug));
  }, [slug]);

  const ranges = Object.entries(product.productsByPrice).filter(([, list]) => list.length > 0);

  return (
    <>
      {ranges.length === 0 && <div className="emptyState">No products here yet.</div>}
      {ranges.map(([key, list]) => (
        <Card
          key={key}
          headerLeft={
            <span style={{ textTransform: "capitalize" }}>
              {name} {key.startsWith("above") ? "above" : "under"} ₹{priceRange[key]?.toLocaleString("en-IN")}
            </span>
          }
          style={{ width: "auto", margin: "16px 10px" }}
        >
          <div className="storeRow">
            {list.map((item) => (
              <Link key={item._id} to={`/${item.slug}/${item._id}/p`} className="productContainer">
                <div className="productImgContainer">
                  <img src={item.productPictures[0]?.img} alt="" />
                </div>
                <div className="productInfo">
                  <div style={{ margin: "10px 0" }}>{item.name}</div>
                  <Price value={item.price} />
                </div>
              </Link>
            ))}
          </div>
        </Card>
      ))}
    </>
  );
};

export default ProductStore;
