import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router";
import { getProductDetailsById } from "../../actions";
import Layout from "../../components/Layout";
import { IoIosArrowForward, IoMdCart } from "react-icons/io";
import { BiRupee } from "react-icons/bi";
import { AiFillThunderbolt } from "react-icons/ai";
import { MaterialButton, Breed } from "../../components/MaterialUI";
import "./style.css";
import { addToCart } from "../../actions";
import { categoryPath } from "../../helpers/categoryPath";

/**
 * @author
 * @function ProductDetailsPage
 **/

const findCategory = (categories, id) => {
  for (const category of categories) {
    if (category._id === id) return category;
    const child = findCategory(category.children, id);
    if (child) return child;
  }
  return null;
};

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
        <div className="emptyState">{error || "Loading..."}</div>
      </Layout>
    );
  }

  const category = findCategory(categories, product.category);
  const inStock = product.quantity > 0;
  const buy = async (to) => {
    const { _id, name, price } = product;
    const img = product.productPictures[0]?.img;
    await dispatch(addToCart({ _id, name, price, img }));
    navigate(to);
  };

  return (
    <Layout>
      <div className="productDescriptionContainer">
        <div className="productMedia">
          <div className="verticalImageStack">
            {product.productPictures.map((thumb, index) => (
              <button
                type="button"
                className="thumbnail"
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
            <div className="flexRow">
              <MaterialButton
                title="ADD TO CART"
                bgColor="#ff9f00"
                textColor="#ffffff"
                style={{ marginRight: "5px" }}
                icon={<IoMdCart />}
                disabled={!inStock}
                onClick={() => buy(`/cart`)}
              />
              <MaterialButton
                title="BUY NOW"
                bgColor="#fb641b"
                textColor="#ffffff"
                style={{ marginLeft: "5px" }}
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
            <p className="productTitle">{product.name}</p>
            <div className="flexRow priceContainer">
              <span className="price">
                <BiRupee />
                {product.price.toLocaleString("en-IN")}
              </span>
            </div>
            <div className={inStock ? "extraOffer" : "formError"}>{inStock ? "In stock" : "Out of stock"}</div>
            <p className="descriptionRow">
              <span className="descriptionLabel">Description</span>
              <span className="descriptionText">{product.description}</span>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProductDetailsPage;
