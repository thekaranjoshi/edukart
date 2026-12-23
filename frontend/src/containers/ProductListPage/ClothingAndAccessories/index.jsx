import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProductsBySlug } from "../../../actions";
import ProductGrid from "../../../components/ProductGrid";
import { findCategory } from "../../../helpers/categoryPath";

/**
 * @author
 * @function ClothingAndAccessories
 **/

// the plain product grid (the name is kept from the first version)
const ClothingAndAccessories = ({ slug }) => {
  const product = useSelector((state) => state.product);
  const categories = useSelector((state) => state.category.categories);
  const dispatch = useDispatch();
  const category = findCategory(categories, (c) => c.slug === slug);
  const loading = product.listSlug !== slug || product.listLoading;
  const count = product.products.length;

  useEffect(() => {
    dispatch(getProductsBySlug(slug));
  }, [slug]);

  const renderProducts = () => {
    if (loading) return <div className="emptyState"><span className="spinner" />Loading...</div>;
    if (product.listError) return <div className="emptyState">{product.listError}</div>;
    if (count === 0) return <div className="emptyState">No products here yet.</div>;
    return <ProductGrid products={product.products} />;
  };

  return (
    <div className="pageWidth">
      {category && <h2 className="pageTitle">{category.name}</h2>}
      {!loading && count > 0 && <p className="pageCount">{count} {count === 1 ? "product" : "products"}</p>}
      {renderProducts()}
    </div>
  );
};

export default ClothingAndAccessories;
