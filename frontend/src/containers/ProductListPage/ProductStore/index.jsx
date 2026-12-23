import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProductsBySlug } from "../../../actions";
import ProductGrid from "../../../components/ProductGrid";
import { findCategory } from "../../../helpers/categoryPath";
import { formatPrice } from "../../../helpers/format";
import "../style.css";

/**
 * @author
 * @function ProductStore
 **/

const ProductStore = ({ slug }) => {
  const product = useSelector((state) => state.product);
  const categories = useSelector((state) => state.category.categories);
  const priceRange = product.priceRange;
  const dispatch = useDispatch();
  const name =
    findCategory(categories, (c) => c.slug === slug)?.name ||
    slug.replace(/-[a-f0-9]{6}$/, "").replace(/-/g, " ");
  const loading = product.listSlug !== slug || product.listLoading;

  useEffect(() => {
    dispatch(getProductsBySlug(slug));
  }, [slug]);

  const ranges = Object.entries(product.productsByPrice).filter(([, list]) => list.length > 0);

  const renderRanges = () => {
    if (loading) return <div className="emptyState"><span className="spinner" />Loading...</div>;
    if (product.listError) return <div className="emptyState">{product.listError}</div>;
    if (ranges.length === 0) return <div className="emptyState">No products here yet.</div>;
    return ranges.map(([key, list]) => (
      <section key={key} className="priceBand">
        <h3 className="sectionTitle">
          {name} {key.startsWith("above") ? "above" : "under"} {formatPrice(priceRange[key])}
        </h3>
        <ProductGrid products={list} />
      </section>
    ));
  };

  return <div className="pageWidth">{renderRanges()}</div>;
};

export default ProductStore;
