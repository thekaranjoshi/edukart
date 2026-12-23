import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import {
    addCategory,
    updateCategories,
    deleteCategories as deleteCategoriesAction
} from '../../actions';
import Modal from '../../components/UI/Modal';
import CheckboxTree from 'react-checkbox-tree';
import {
    IoIosSquareOutline,
    IoIosCheckbox,
    IoIosRemoveCircleOutline,
    IoIosArrowForward,
    IoIosArrowDown,
    IoIosAdd,
    IoIosTrash,
    IoIosCloudUpload
} from 'react-icons/io'

import 'react-checkbox-tree/lib/react-checkbox-tree.css';
import UpdateCategoriesModal from './components/UpdateCategoriesModal';
import AddCategoryModal from './components/AddCategoryModal';
import linearCategories from '../../helpers/linearCategories';
import './style.css';

/**
* @author
* @function Category
**/

const Category = () => {

    const category = useSelector(state => state.category);
    const [categoryName, setCategoryName] = useState('');
    const [parentCategoryId, setParentCategoryId] = useState('');
    const [categoryImage, setCategoryImage] = useState(null);
    const [show, setShow] = useState(false);
    const [checked, setChecked] = useState([]);
    const [expanded, setExpanded] = useState([]);
    const [checkedArray, setCheckedArray] = useState([]);
    const [expandedArray, setExpandedArray] = useState([]);
    const [updateCategoryModal, setUpdateCategoryModal] = useState(false);
    const [deleteCategoryModal, setDeleteCategoryModal] = useState(false);
    const dispatch = useDispatch();

    const submitCategory = () => {

        const form = new FormData();

        if (categoryName.trim() === "") {
            alert('Category name is required');
            return;
        }

        form.append('name', categoryName);
        form.append('parentId', parentCategoryId);
        if (categoryImage) form.append('categoryImage', categoryImage);
        dispatch(addCategory(form));
        setCategoryName('');
        setParentCategoryId('');
        setCategoryImage(null);
        setShow(false);
    }
    const handleShow = () => setShow(true);

    const renderCategories = (categories) =>
        categories.map((category) => ({
            label: category.name,
            value: category._id,
            children: category.children.length > 0 ? renderCategories(category.children) : undefined
        }));

    const categoryList = linearCategories(category.categories);

    // categories that are ticked, and categories that are only opened
    const selection = () => {
        const find = (ids) => ids.map((id) => categoryList.find((c) => c.value === id)).filter(Boolean);
        return {
            checkedItems: find(checked),
            expandedItems: find(expanded.filter((id) => !checked.includes(id))),
        };
    }

    const updateCategory = () => {
        const { checkedItems, expandedItems } = selection();
        setCheckedArray(checkedItems);
        setExpandedArray(expandedItems);
        setUpdateCategoryModal(true);
    }

    const handleCategoryInput = (key, value, index, type) => {
        const setter = type === "checked" ? setCheckedArray : setExpandedArray;
        setter((items) => items.map((item, _index) => index === _index ? { ...item, [key]: value } : item));
    }

    const updateCategoriesForm = () => {
        const form = new FormData();

        [...expandedArray, ...checkedArray].forEach((item) => {
            form.append('_id', item.value);
            form.append('name', item.name);
            form.append('parentId', item.parentId ? item.parentId : "");
            form.append('type', item.type ? item.type : "");
        });
        if (expandedArray.length + checkedArray.length > 0) {
            dispatch(updateCategories(form));
        }
        setUpdateCategoryModal(false);
    }

    const deleteCategory = () => {
        const { checkedItems, expandedItems } = selection();
        setCheckedArray(checkedItems);
        setExpandedArray(expandedItems);
        setDeleteCategoryModal(true);
    }

    const deleteCategories = () => {
        // only ticked categories are deleted
        if (checkedArray.length > 0) {
            dispatch(deleteCategoriesAction(checkedArray.map((item) => ({ _id: item.value }))));
            setChecked([]);
        }
        setDeleteCategoryModal(false);
    }

    const renderDeleteCategoryModal = () => {
        return (
            <Modal
                modalTitle="Confirm"
                show={deleteCategoryModal}
                handleClose={() => setDeleteCategoryModal(false)}
                buttons={[
                    {
                        label: 'No',
                        color: 'primary',
                        onClick: () => setDeleteCategoryModal(false)
                    },
                    {
                        label: 'Yes',
                        color: 'danger',
                        onClick: deleteCategories
                    }
                ]}
            >
                {checkedArray.length > 0 ? (
                    <>
                        <p>Delete these categories?</p>
                        <ul>{checkedArray.map((item) => <li key={item.value}>{item.name}</li>)}</ul>
                    </>
                ) : (
                    <p>Tick the categories you want to delete first.</p>
                )}
            </Modal>
        );
    }

    return (
        <Layout sidebar>
            <Container>
                <Row>
                    <Col md={12}>
                        <div className="pageHeader">
                            <h3>Category</h3>
                            <div className="actionBtnContainer">
                                <span>Actions: </span>
                                <button type="button" onClick={handleShow}><IoIosAdd /> <span>Add</span></button>
                                <button type="button" onClick={deleteCategory}><IoIosTrash /> <span>Delete</span></button>
                                <button type="button" onClick={updateCategory}><IoIosCloudUpload /> <span>Edit</span></button>
                            </div>

                        </div>

                    </Col>
                </Row>
                {category.error && <Alert variant="danger">{category.error}</Alert>}
                <Row>
                    <Col md={12}>
                        <div className="panel categoryPanel">
                        {category.categories.length === 0 && <p className="emptyNote">No categories yet.</p>}
                        <CheckboxTree
                            nodes={renderCategories(category.categories)}
                            checked={checked}
                            expanded={expanded}
                            showNodeIcon={false}
                            onCheck={checked => setChecked(checked)}
                            onExpand={expanded => setExpanded(expanded)}
                            icons={{
                                check: <IoIosCheckbox />,
                                uncheck: <IoIosSquareOutline />,
                                halfCheck: <IoIosRemoveCircleOutline />,
                                expandClose: <IoIosArrowForward />,
                                expandOpen: <IoIosArrowDown />
                            }}
                        />
                        </div>
                    </Col>
                </Row>
            </Container>
            <AddCategoryModal
                show={show}
                handleClose={() => setShow(false)}
                onSubmit={submitCategory}
                modalTitle={'Add New Category'}
                categoryName={categoryName}
                setCategoryName={setCategoryName}
                parentCategoryId={parentCategoryId}
                setParentCategoryId={setParentCategoryId}
                categoryList={categoryList}
                handleCategoryImage={(e) => setCategoryImage(e.target.files[0] || null)}
            />
            <UpdateCategoriesModal
                show={updateCategoryModal}
                handleClose={() => setUpdateCategoryModal(false)}
                onSubmit={updateCategoriesForm}
                modalTitle={'Update Categories'}
                size="lg"
                expandedArray={expandedArray}
                checkedArray={checkedArray}
                handleCategoryInput={handleCategoryInput}
                categoryList={categoryList}
            />
            {renderDeleteCategoryModal()}
        </Layout>
    )

}

export default Category
