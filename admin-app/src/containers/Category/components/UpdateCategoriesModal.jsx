import React from 'react';
import Input from '../../../components/UI/Input';
import Modal from '../../../components/UI/Modal';
import {Row, Col} from 'react-bootstrap';


const UpdateCategoriesModal = (props) => {

    const {
        show,
        handleClose,
        modalTitle,
        size,
        expandedArray,
        checkedArray,
        handleCategoryInput,
        categoryList,
        onSubmit
    } = props;

    const renderRows = (items, group) =>
        items.map((item, index) =>
            <Row key={item.value}>
                <Col xs={12} md>
                    <Input
                        value={item.name}
                        placeholder={`Category Name`}
                        onChange={(e) => handleCategoryInput('name', e.target.value, index, group)}
                    />
                </Col>
                <Col>
                    <Input
                        type="select"
                        value={item.parentId || ""}
                        placeholder="no parent"
                        options={categoryList.filter((option) => option.value !== item.value)}
                        onChange={(e) => handleCategoryInput('parentId', e.target.value, index, group)}
                    />
                </Col>
                <Col>
                    <select
                        className="form-select form-select-sm"
                        aria-label="Type"
                        value={item.type || ""}
                        onChange={(e) => handleCategoryInput('type', e.target.value, index, group)}
                    >
                        <option value="">Select Type</option>
                        <option value="store">Store</option>
                        <option value="product">Product</option>
                        <option value="page">Page</option>
                    </select>
                </Col>
            </Row>
        );

    return (
        <Modal
            show={show}
            handleClose={handleClose}
            onSubmit={onSubmit}
            modalTitle={modalTitle}
            size={size}
        >
            {expandedArray.length + checkedArray.length === 0 && <p>Tick or open a category first.</p>}
            {expandedArray.length > 0 && <h6>Expanded</h6>}
            {renderRows(expandedArray, 'expanded')}
            {checkedArray.length > 0 && <h6>Checked Categories</h6>}
            {renderRows(checkedArray, 'checked')}
        </Modal>
    );
}

export default UpdateCategoriesModal;
