import React, { useState } from 'react';
import Modal from '../../components/UI/Modal';
import Layout from '../../components/Layout';
import Input from '../../components/UI/Input';
import { Container, Row, Col, Button, Alert } from 'react-bootstrap';
import linearCategories from '../../helpers/linearCategories';
import { useSelector, useDispatch } from 'react-redux';
import { createPage } from '../../actions';

/**
* @author
* @function NewPage
**/

const NewPage = () => {

    const [createModal, setCreateModal] = useState(false);
    const [title, setTitle] = useState('');
    const category = useSelector(state => state.category);
    const [categoryId, setCategoryId] = useState('');
    const [desc, setDesc] = useState('');
    const [banners, setBanners] = useState([]);
    const [products, setProducts] = useState([]);
    const [saved, setSaved] = useState(false);
    const dispatch = useDispatch();
    const page = useSelector(state => state.page);

    // only categories of type "page" show a page in the shop
    const categories = linearCategories(category.categories).filter((c) => c.type === 'page');

    const openModal = () => {
        setSaved(false);
        setCreateModal(true);
    }

    const addFile = (setter) => (e) => {
        const file = e.target.files[0];
        if (file) setter((files) => [...files, file]);
        e.target.value = '';
    }

    const submitPageForm = async () => {
        const form = new FormData();
        form.append('title', title);
        form.append('description', desc);
        form.append('category', categoryId);
        banners.forEach((banner) => form.append('banners', banner));
        products.forEach((product) => form.append('products', product));

        if (await dispatch(createPage(form))) {
            setCreateModal(false);
            setSaved(true);
            setTitle('');
            setCategoryId('');
            setDesc('');
            setProducts([]);
            setBanners([]);
        }
    }

    const renderCreatePageModal = () => {
        return (
            <Modal
                show={createModal}
                modalTitle={'Create New Page'}
                handleClose={() => setCreateModal(false)}
                onSubmit={submitPageForm}
            >
                <Container>
                    {page.error && <Alert variant="danger">{page.error}</Alert>}
                    <Row>
                        <Col>
                            <Input
                                type="select"
                                value={categoryId}
                                onChange={(e) => setCategoryId(e.target.value)}
                                options={categories}
                                placeholder={'Select Category'}
                            />
                        </Col>
                    </Row>

                    <Row>
                        <Col>
                            <Input
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder={'Page Title'}
                            />
                        </Col>
                    </Row>

                    <Row>
                        <Col>
                            <Input
                                value={desc}
                                onChange={(e) => setDesc(e.target.value)}
                                placeholder={'Page Desc'}
                            />
                        </Col>
                    </Row>

                    {banners.map((banner, index) => <Row key={index}><Col>{banner.name}</Col></Row>)}
                    <Row>
                        <Col>
                            <Input label="Banner image" type="file" accept="image/png,image/jpeg,image/gif,image/webp" onChange={addFile(setBanners)} />
                        </Col>
                    </Row>

                    {products.map((product, index) => <Row key={index}><Col>{product.name}</Col></Row>)}
                    <Row>
                        <Col>
                            <Input label="Tile image" type="file" accept="image/png,image/jpeg,image/gif,image/webp" onChange={addFile(setProducts)} />
                        </Col>
                    </Row>
                </Container>
            </Modal>
        );
    }


    return (
        <Layout sidebar>
            <div className="pageHeader">
                <h3>Page</h3>
            </div>
            {saved && <Alert variant="success">Page saved.</Alert>}
            <div className="panel">
                <p>Create or replace the banner page of a category whose type is "Page".</p>
                {
                    page.loading ?
                    <p className="mb-0">Creating Page...please wait</p>
                    :
                    <Button variant="dark" size="sm" onClick={openModal}>Create Page</Button>
                }
            </div>
            {renderCreatePageModal()}
        </Layout>
    )

}

export default NewPage
