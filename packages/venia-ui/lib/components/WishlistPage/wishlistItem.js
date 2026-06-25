import React, { useEffect, useMemo } from 'react';

//import { Trash2 } from 'react-feather';
import { Heart } from 'react-feather';
import { useIntl } from 'react-intl';
import { useToasts } from '@magento/peregrine';
import { useWishlistItem } from '@magento/peregrine/lib/talons/WishlistPage/useWishlistItem';
import { Link, resourceUrl } from '@magento/venia-drivers';
import { mergeClasses } from '../../classify'; // { useStyl_e } from '../../classify';
import Icon from '../Icon';
import Image from '../Image';
import Price from '../Price';
import LoadingIndicator from '../LoadingIndicator';

import defaultClasses from './wishlistItem.module.css';
import { useGalleryItem } from '@magento/peregrine/lib/talons/Gallery/useGalleryItem';
import { useTheme } from '../App/theme';

const WishlistItem = props => {
    const { item } = props;

    const { configurable_options: configurableOptions = [], product } = item;
    console.log('product33', product);
    const { handleLinkClick } = useGalleryItem(props);

    // console.log('useGalleryItem(props)', useGalleryItem(props));
    const {
        name,
        price_range: priceRange,
        stock_status: stockStatus,
        url_key: url_key,
        url_suffix: url_suffix
    } = product;

    const minimumPrice = product.price_range.minimum_price;

    const talonProps = useWishlistItem(props);
    const productLink = resourceUrl(`/${url_key}${url_suffix || ''}`);

    const {
        addToCartButtonProps,
        handleRemoveProductFromWishlist,
        hasError,
        isRemovalInProgress,
        isSupportedProductType
    } = talonProps;

    const { formatMessage } = useIntl();
    const [, { addToast }] = useToasts();

    useEffect(() => {
        if (hasError) {
            addToast({
                type: 'error',
                message: formatMessage({
                    id: 'wishlistItem.addToCartError',
                    defaultMessage:
                        'Something went wrong. Please refresh and try again.'
                }),
                timeout: 5000
            });
        }
    }, [addToast, formatMessage, hasError]);

    const classes = mergeClasses(defaultClasses, props.classes); // const classes = useStyl_e(defaultClasses, props.classes);
    const { isDark } = useTheme();
    const optionElements = useMemo(() => {
        return configurableOptions.map(option => {
            const {
                id,
                option_label: optionLabel,
                value_label: valueLabel
            } = option;

            const optionString = `${optionLabel} : ${valueLabel}`;

            return (
                <span className={classes.option} key={id}>
                    {optionString}
                </span>
            );
        });
    }, [classes.option, configurableOptions]);

    const imageProps = {
        product: {
            image:
                stockStatus === 'OUT_OF_STOCK'
                    ? classes.image_disabled
                    : classes.image
        },

        ...talonProps.imageProps,
        src: talonProps.imageProps.src.replace(
            'http://server1.heliosdemo.com:8443',
            ''
        )
    };
    console.log('imageProps', imageProps);
    const removeProductAriaLabel = formatMessage({
        id: 'wishlistItem.removeAriaLabel',
        defaultMessage: 'Remove Product from wishlist'
    });

    const rootClass = isRemovalInProgress
        ? classes.root_disabled
        : classes.root;

    const addToCart = isSupportedProductType ? (
        <button
            className={classes.addToCart}
            {...addToCartButtonProps}
            data-cy="wishlistItem-addToCart"
        >
            {formatMessage({
                id: 'wishlistItem.addToCart',
                defaultMessage: 'Add to Cart'
            })}
        </button>
    ) : null;

    const SpecialPrice = () => {
        if (minimumPrice.discount.percent_off !== 0) {
            return (
                <p className={classes.productPrice}>
                    <div className={classes.regularPrice}>
                        <strike>
                            {
                                <Price
                                    currencyCode={
                                        minimumPrice.regular_price.currency
                                    }
                                    value={minimumPrice.regular_price.value}
                                />
                            }
                        </strike>
                    </div>
                    <div className={classes.finalPrice}>
                        {
                            <Price
                                currencyCode={minimumPrice.final_price.currency}
                                value={minimumPrice.final_price.value}
                            />
                        }
                    </div>
                </p>
            );
        } else {
            return (
                <p className={classes.productPrice}>
                    <div className={classes.regularPrice}>
                        {
                            <Price
                                currencyCode={
                                    minimumPrice.regular_price.currency
                                }
                                value={minimumPrice.regular_price.value}
                            />
                        }
                    </div>
                </p>
            );
        }
    };

    return (
        <div className={rootClass} data-cy="wishlistItem-root">
            <div className={classes.wishlistItemContainer}>
                <Link
                    onClick={handleLinkClick}
                    to={productLink}
                    className={classes.images}
                >
                    <div className="wishlist-img position-relative">
                        <Image {...imageProps} />
                        {isRemovalInProgress && (
                            <div
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    height: '100%',
                                    width: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    zIndex: 1
                                }}
                            >
                                <LoadingIndicator />
                            </div>
                        )}
                    </div>

                    {/* <div className='wishlist-img'>
                        <Image {...imageProps} />
                    </div> */}
                    <span
                        className={isDark ? classes.name_dark : classes.name}
                        data-cy="wishlistItem-productName"
                    >
                        {name}
                    </span>
                    <div
                        className={isDark ? classes.priceContainer_dark : classes.priceContainer}
                        data-cy="wishlistItem-priceContainer"
                    >
                        {<SpecialPrice />}
                    </div>

                    {optionElements}

                    {/* {addToCart}  */}
                </Link>
                <button
                    className={classes.deleteItem}
                    onClick={handleRemoveProductFromWishlist}
                    aria-label={removeProductAriaLabel}
                    data-cy="wishlistItem-deleteItem">
                    {/* <Icon size={16} src={() => <Heart fill="red" />} /> */}
                    <span className={classes.heartFill}>
                        <svg width="16" height="14" viewBox="0 0 16 14" xmlns="http://www.w3.org/2000/svg" >
                            <path d="M7.17722 2.44591L8 3.63697L8.82277 2.44591C9.41978 1.58169 10.4505 1 11.6364 1C13.5304 1 15 2.46837 15 4.2C15 6.44942 13.967 8.26489 12.6172 9.68683C11.2608 11.1156 9.63411 12.0907 8.59939 12.6206C8.21769 12.8161 7.78231 12.8161 7.40061 12.6206C6.36589 12.0907 4.73918 11.1156 3.38282 9.68683C2.03299 8.26489 1 6.44942 1 4.2C1 2.46837 2.46958 1 4.36364 1C5.54951 1 6.58022 1.58169 7.17722 2.44591Z" stroke-width="2" />
                        </svg>
                    </span>
                </button>
            </div>
        </div>
    );
};

export default WishlistItem;
