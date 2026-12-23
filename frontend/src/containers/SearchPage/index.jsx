import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import axios, { errorMessage } from "../../helpers/axios";
import Layout from "../../components/Layout";
import Card from "../../components/UI/Card";
import ProductGrid from "../../components/ProductGrid";
import "./style.css";

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = (searchParams.get("q") || "").trim().slice(0, 60);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!query) return;
    let current = true; // a slow answer to an older search is ignored
    axios
      .get("/search", { params: { q: query } })
      .then((res) => current && setResult({ query, ...res.data }))
      .catch((error) => current && setResult({ query, error: errorMessage(error) }));
    return () => {
      current = false;
    };
  }, [query]);

  const message = (content) => (
    <Card>
      <div className="emptyState">{content}</div>
    </Card>
  );

  const renderResults = () => {
    if (!query) return message("Type a product or category name in the search box.");
    if (result?.query !== query) return message(<><span className="spinner" />Searching...</>);
    if (result.error) return message(result.error);
    if (result.products.length === 0) {
      return message(`No products match "${query}". Try a shorter word or a category such as "Audio".`);
    }
    const count = result.products.length;
    return (
      <>
        <h2 className="searchTitle">
          {result.more ? `First ${count} results` : `${count} ${count === 1 ? "result" : "results"}`} for "{query}"
        </h2>
        <ProductGrid products={result.products} />
      </>
    );
  };

  return (
    <Layout>
      <div className="searchPage pageWidth">{renderResults()}</div>
    </Layout>
  );
};

export default SearchPage;
