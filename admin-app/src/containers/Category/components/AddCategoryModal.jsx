import React from 'react';
import Input from '../../../components/UI/Input';
import Modal from '../../../components/UI/Modal';
import { Row, Col } from 'react-bootstrap';


const AddCategoryModal = (props) => {

    const {
        show,
        handleClose,
        modalTitle,
        categoryName,
        setCategoryName,
        parentCategoryId,
        setParentCategoryId,
        categoryList,
        handleCategoryImage,
        onSubmit
    } = props;

    return (
        <Modal
            show={show}
            handleClose={handleClose}
            onSubmit={onSubmit}
            modalTitle={modalTitle}
        >
            <Row>
                <Col>
                    <Input
                        value={categoryName}
                        placeholder={`Category Name`}
                        onChange={(e) => setCategoryName(e.target.value)}
                        className="form-control-sm"
                    />
                </Col>
                <Col>
                    <Input
                        type="select"
                        value={parentCategoryId}
                        placeholder="select parent"
                        options={categoryList}
                        onChange={(e) => setParentCategoryId(e.target.value)}
                    />
                </Col>
            </Row>
            <Row>
                <Col>
                    <input type="file" aria-label="Category image" accept="image/png,image/jpeg,image/gif,image/webp" onChange={handleCategoryImage} />
                </Col>
            </Row>


        </Modal>
    );
}

export default AddCategoryModal;
