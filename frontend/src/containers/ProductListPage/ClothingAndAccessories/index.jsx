import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProductsBySlug } from "../../../actions";
import Card from "../../../components/UI/Card";
import ProductGrid from "../../../components/ProductGrid";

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
      {product.products.length === 0 ? (
        <Card>
          <div className="emptyState">No products here yet.</div>
        </Card>
      ) : (
        <ProductGrid products={product.products} />
      )}
    </div>
  );
};

export default ClothingAndAccessories;
