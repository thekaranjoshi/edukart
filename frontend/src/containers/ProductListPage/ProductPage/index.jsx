import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProductPage } from '../../../actions';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from 'react-responsive-carousel';
import Card from '../../../components/UI/Card';
import './style.css';

/**
* @author
* @function ProductPage
**/

const ProductPage = ({ cid }) => {

    const dispatch = useDispatch();
    const { page, pageRequest } = useSelector(state => state.product);

    useEffect(() => {
        dispatch(getProductPage({ cid }));
    }, [cid]);

    if (!page.banners) {
        return <div className="emptyState">{pageRequest ? "Loading..." : "This page has not been created yet."}</div>;
    }

    return (
        <div className="pageWidth campaign">
            <h3>{page.title}</h3>
            {page.banners.length > 0 && (
                <Carousel showThumbs={false} showStatus={false} infiniteLoop>
                    {page.banners.map((banner, index) =>
                        <div key={index}>
                            <img src={banner.img} alt="" />
                        </div>
                    )}
                </Carousel>
            )}
            <div className="pageTiles">
                {page.products.map((product, index) =>
                    <Card key={index} className="pageTile">
                        <img src={product.img} alt="" />
                    </Card>
                )}
            </div>
        </div>
    )

}

export default ProductPage
