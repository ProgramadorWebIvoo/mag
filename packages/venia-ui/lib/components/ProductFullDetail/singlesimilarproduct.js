/* eslint-disable react-hooks/rules-of-hooks */
import React from 'react';
import { useGalleryItem } from '@magento/peregrine/lib/talons/Gallery/useGalleryItem';
import WishlistGalleryButton from '../Wishlist/AddToListButton';
import { mergeClasses } from '../../classify';
import defaultClasses from './productFullDetail.css';
import { Link, resourceUrl } from '@magento/venia-drivers';
import Price from '@magento/venia-ui/lib/components/Price';
import { useProductFullDetail } from '@magento/peregrine/lib/talons/ProductFullDetail/useProductFullDetail';
import {
    ADD_CONFIGURABLE_MUTATION,
    ADD_SIMPLE_MUTATION
} from './productFullDetail.gql';
import Image from '../Image';
//import WishlistGalleryButton from '../Wishlist/AddToListButton';
const Singlesimilarproduct = props => {
    const { product } = props;
    const { item, wishlistButtonProps } = useGalleryItem(props);
    const classes = mergeClasses(defaultClasses, props.classes);

    if (!item) {
        return <ItemPlaceholder classes={classes} />;
    }
    const wishlistButton = wishlistButtonProps ? (
        <WishlistGalleryButton {...wishlistButtonProps} />
    ) : null;
    const IMAGE_WIDTH = '90px';
    const talonProps = useProductFullDetail({
        addConfigurableProductToCartMutation: ADD_CONFIGURABLE_MUTATION,
        addSimpleProductToCartMutation: ADD_SIMPLE_MUTATION,
        product
    });
    const { productDetails } = talonProps;
    return (
        <div className={classes.productItemsDetails}>
            <Link
                //onClick={handleLinkClick}
                to={resourceUrl(`/${item.url_key}${item.url_suffix || ''}`)}
            >
                <div className={classes.flexitem}>
                    <Image
                        alt={'no'}
                        resource={item.thumbnail.url}
                        width={IMAGE_WIDTH}
                    />
                    <h3>{item.name}</h3>
                    <p>
                        <Price
                            currencyCode={productDetails.price.currency}
                            value={
                                item.price_range.minimum_price.final_price.value
                            }
                        />
                    </p>
                </div>
            </Link>

            <div className={classes.actionsContainer}>{wishlistButton}</div>
        </div>
    );
};

export default Singlesimilarproduct;
