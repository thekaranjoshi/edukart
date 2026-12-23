import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router";
import { getProductDetailsById } from "../../actions";
import Layout from "../../components/Layout";
import { IoIosArrowForward, IoIosCheckmarkCircle, IoMdCart } from "react-icons/io";
import { AiFillThunderbolt } from "react-icons/ai";
import { MaterialButton, Breed } from "../../components/MaterialUI";
import "./style.css";
import { addToCart } from "../../actions";
import { categoryPath, findCategory } from "../../helpers/categoryPath";
import { formatPrice } from "../../helpers/format";

/**
 * @author
 * @function ProductDetailsPage
 **/

const ProductDetailsPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { productId } = useParams();
  const { productDetails: product, error } = useSelector((state) => state.product);
  const categories = useSelector((state) => state.category.categories);
  const [picture, setPicture] = React.useState(0);

  useEffect(() => {
    setPicture(0);
    dispatch(getProductDetailsById({ productId }));
  }, [productId]);

  if (product._id !== productId) {
    return (
      <Layout>
        <div className="emptyState">
          {!error && <span className="spinner" />}
          {error || "Loading..."}
        </div>
      </Layout>
    );
  }

  const category = findCategory(categories, (c) => c._id === product.category);
  const inStock = product.quantity > 0;
  const buy = async (to) => {
    const { _id, name, price } = product;
    const img = product.productPictures[0]?.img;
    await dispatch(addToCart({ _id, name, price, img }));
    navigate(to);
  };

  return (
    <Layout>
      <div className="pageWidth">
      <div className="productDescriptionContainer">
        <div className="productMedia">
          <div className="verticalImageStack">
            {product.productPictures.map((thumb, index) => (
              <button
                type="button"
                className={`thumbnail ${picture === index ? "active" : ""}`}
                key={index}
                onClick={() => setPicture(index)}
                aria-label={`Picture ${index + 1}`}
              >
                <img src={thumb.img} alt="" />
              </button>
            ))}
          </div>
          <div className="productDescContainer">
            <div className="productDescImgContainer">
              <img src={product.productPictures[picture]?.img} alt={product.name} />
            </div>

            {/* action buttons */}
            <div className="productActions">
              <MaterialButton
                title="ADD TO CART"
                bgColor="var(--accent)"
                textColor="var(--ink)"
                icon={<IoMdCart />}
                disabled={!inStock}
                onClick={() => buy(`/cart`)}
              />
              <MaterialButton
                title="BUY NOW"
                icon={<AiFillThunderbolt />}
                disabled={!inStock}
                onClick={() => buy(`/checkout`)}
              />
            </div>
          </div>
        </div>
        <div className="productText">
          {/* home > category > productName */}
          <Breed
            breed={[
              { name: "Home", href: "/" },
              ...(category ? [{ name: category.name, href: categoryPath(category) }] : []),
              { name: product.name },
            ]}
            breedIcon={<IoIosArrowForward />}
          />
          {/* product description */}
          <div className="productDetails">
            <h1 className="productTitle">{product.name}</h1>
            <div className="price">{formatPrice(product.price)}</div>
            <div className={`stockBadge ${inStock ? "" : "out"}`}>{inStock ? "In stock" : "Out of stock"}</div>
            <ul className="productFacts">
              <li><IoIosCheckmarkCircle /> Free delivery</li>
              <li><IoIosCheckmarkCircle /> Cash on delivery</li>
            </ul>
            <h2 className="descriptionLabel">Description</h2>
            <p className="descriptionText">{product.description}</p>
          </div>
        </div>
      </div>
      </div>
    </Layout>
  );
};

export default ProductDetailsPage;
