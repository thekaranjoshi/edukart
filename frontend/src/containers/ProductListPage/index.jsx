import React from "react";
import { useParams, useSearchParams } from "react-router";
import Layout from "../../components/Layout";
import ClothingAndAccessories from "./ClothingAndAccessories";
import ProductPage from "./ProductPage";
import ProductStore from "./ProductStore";
import "./style.css";

/**
 * @author
 * @function ProductListPage
 **/

const ProductListPage = () => {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type");
  const cid = searchParams.get("cid");

  const renderProduct = () => {
    switch (type) {
      case "store":
        return <ProductStore key={slug} slug={slug} />;
      case "page":
        return <ProductPage key={cid} cid={cid} />;
      default:
        return <ClothingAndAccessories key={slug} slug={slug} />;
    }
  };

  return <Layout>{renderProduct()}</Layout>;
};

export default ProductListPage;
