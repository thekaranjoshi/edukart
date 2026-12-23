import React, { useState } from "react";
import Layout from "../../components/Layout";
import { Container, Row, Col, Table, Alert } from "react-bootstrap";
import Input from "../../components/UI/Input";
import Modal from "../../components/UI/Modal";
import { useSelector, useDispatch } from "react-redux";
import { addProduct, deleteProductById } from "../../actions";
import linearCategories from "../../helpers/linearCategories";
import "./style.css";

/**
 * @author
 * @function Products
 **/

const Products = () => {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [productPictures, setProductPictures] = useState([]);
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [productDetails, setProductDetails] = useState(null);
  const category = useSelector((state) => state.category);
  const product = useSelector((state) => state.product);
  const dispatch = useDispatch();

  const submitProductForm = async () => {
    const form = new FormData();
    form.append("name", name);
    form.append("quantity", quantity);
    form.append("price", price);
    form.append("description", description);
    form.append("category", categoryId);

    for (let pic of productPictures) {
      form.append("productPicture", pic);
    }

    const problem = await dispatch(addProduct(form));
    if (problem) {
      setError(problem);
      return;
    }
    setName("");
    setQuantity("");
    setPrice("");
    setDescription("");
    setCategoryId("");
    setProductPictures([]);
    setShow(false);
  };

  const handleShow = () => {
    setError("");
    setShow(true);
  };

  const handleProductPictures = (e) => {
    const file = e.target.files[0];
    if (file) setProductPictures((pictures) => [...pictures, file]);
    e.target.value = "";
  };

  const renderProducts = () => {
    return (
      <Table className="productTable" responsive hover>
        <thead>
          <tr>
            <th>S.No.</th>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {product.products.map((item, i) => (
            <tr key={item._id}>
              <td>{i + 1}.</td>
              <td>
                <div className="productName">
                  {item.productPictures?.[0] && <img className="rowThumb" src={item.productPictures[0].img} alt="" />}
                  {item.name}
                </div>
              </td>
              <td>₹{item.price.toLocaleString("en-IN")}</td>
              <td>{item.quantity}</td>
              <td>{item.category?.name || "-"}</td>
              <td className="rowActions">
                <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => setProductDetails(item)}>
                  Info
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => {
                    if (window.confirm(`Delete "${item.name}"?`)) {
                      dispatch(deleteProductById({ productId: item._id }));
                    }
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {product.products.length === 0 && (
            <tr>
              <td colSpan={6}><p className="emptyNote">No products yet.</p></td>
            </tr>
          )}
        </tbody>
      </Table>
    );
  };

  const renderAddProductModal = () => {
    return (
      <Modal show={show} handleClose={() => setShow(false)} modalTitle={"Add New Product"} onSubmit={submitProductForm}>
        {error && <Alert variant="danger">{error}</Alert>}
        <Input label="Name" value={name} placeholder={`Product Name`} onChange={(e) => setName(e.target.value)} />
        <Input label="Quantity" type="number" min="0" value={quantity} placeholder={`Quantity`} onChange={(e) => setQuantity(e.target.value)} />
        <Input label="Price" type="number" min="0" value={price} placeholder={`Price`} onChange={(e) => setPrice(e.target.value)} />
        <Input label="Description" value={description} placeholder={`Description`} onChange={(e) => setDescription(e.target.value)} />
        <Input
          type="select"
          value={categoryId}
          placeholder="select category"
          options={linearCategories(category.categories)}
          onChange={(e) => setCategoryId(e.target.value)}
        />
        {productPictures.map((pic, index) => (
          <div key={index}>{pic.name}</div>
        ))}
        <input
          type="file"
          aria-label="Product picture"
          accept="image/png,image/jpeg,image/gif,image/webp"
          onChange={handleProductPictures}
        />
      </Modal>
    );
  };

  const renderProductDetailsModal = () => {
    if (!productDetails) {
      return null;
    }

    return (
      <Modal show handleClose={() => setProductDetails(null)} modalTitle={"Product Details"} size="lg">
        <Row>
          <Col md="6">
            <label className="key">Name</label>
            <p className="value">{productDetails.name}</p>
          </Col>
          <Col md="6">
            <label className="key">Price</label>
            <p className="value">{productDetails.price}</p>
          </Col>
        </Row>
        <Row>
          <Col md="6">
            <label className="key">Quantity</label>
            <p className="value">{productDetails.quantity}</p>
          </Col>
          <Col md="6">
            <label className="key">Category</label>
            <p className="value">{productDetails.category?.name || "-"}</p>
          </Col>
        </Row>
        <Row>
          <Col md="12">
            <label className="key">Description</label>
            <p className="value">{productDetails.description}</p>
          </Col>
        </Row>
        <Row>
          <Col>
            <label className="key">Product Pictures</label>
            <div style={{ display: "flex", flexWrap: "wrap" }}>
              {productDetails.productPictures.map((picture, index) => (
                <div className="productImgContainer" key={index}>
                  <img src={picture.img} alt="" />
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Modal>
    );
  };

  return (
    <Layout sidebar>
      <Container>
        <Row>
          <Col md={12}>
            <div className="pageHeader">
              <h3>Products</h3>
              <button type="button" className="btn btn-dark btn-sm" onClick={handleShow}>Add</button>
            </div>
          </Col>
        </Row>
        <Row>
          <Col><div className="panel tablePanel">{renderProducts()}</div></Col>
        </Row>
      </Container>
      {renderAddProductModal()}
      {renderProductDetailsModal()}
    </Layout>
  );
};

export default Products;
