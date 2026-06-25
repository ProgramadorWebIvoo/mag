import React, { Fragment, Suspense, useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { arrayOf, bool, number, shape, string } from 'prop-types';
import { Form } from 'informed';
import { Lock as LockIcon } from 'react-feather';
//import { Info } from 'react-feather';

import Price from '@magento/venia-ui/lib/components/Price';
import { useProductFullDetail } from '@magento/peregrine/lib/talons/ProductFullDetail/useProductFullDetail';
import { isProductConfigurable } from '@magento/peregrine/lib/util/isProductConfigurable';

import { mergeClasses } from '../../classify';
import Breadcrumbs from '../Breadcrumbs';
import Button from '../Button';
import Carousel from '../ProductImageCarousel';
import FormError from '../FormError';
import { fullPageLoadingIndicator } from '../LoadingIndicator';
import { QuantityFields } from '../CartPage/ProductListing/quantity';
import RichText from '../RichText';
import Tab from '@material-ui/core/Tab';
import Tabs from '@material-ui/core/Tabs';
import Icon from '../Icon';
import Image from '../Image';
import { Link, resourceUrl } from '@magento/venia-drivers';
import addbutton from '../../components/Imagess/ic_buttonplus.png';
import defaultClasses from './productFullDetail.css';
import {
    ADD_CONFIGURABLE_MUTATION,
    ADD_SIMPLE_MUTATION
} from './productFullDetail.gql';
//import { useGalleryItem } from '../../../../peregrine/lib/talons/Gallery/useGalleryItem';
const WishlistButton = React.lazy(() => import('../Wishlist/AddToListButton'));
import Similarlproducts from './similarlproducts';
//import WishlistGalleryButton from '../Wishlist/AddToListButton';
import { useTheme } from '../App/theme';
import { useUserContext } from '@magento/peregrine/lib/context/user';
import AuthModal from '@magento/venia-ui/lib/components/AuthModal';
import { useNavigation } from '@magento/peregrine/lib/talons/Navigation/useNavigation';
import WhatsAppModal from "./whatAppModel";

const Options = React.lazy(() => import('../ProductOptions'));

// Correlate a GQL error message to a field. GQL could return a longer error
// string but it may contain contextual info such as product id. We can use
// parts of the string to check for which field to apply the error.
const ERROR_MESSAGE_TO_FIELD_MAPPING = {
    'The requested qty is not available': 'quantity',
    'Product that you are trying to add is not available.': 'quantity',
    "The product that was requested doesn't exist.": 'quantity'
};

// Field level error messages for rendering.
const ERROR_FIELD_TO_MESSAGE_MAPPING = {
    quantity: 'The requested quantity is not available.'
};


const ProductFullDetail = props => {
    const { product } = props;
    console.log('product1234', props);
    const talonProps = useProductFullDetail({
        addConfigurableProductToCartMutation: ADD_CONFIGURABLE_MUTATION,
        addSimpleProductToCartMutation: ADD_SIMPLE_MUTATION,
        product
    });
    ///const { handleLinkClick } = useGalleryItem(props);
    // const silmilarproductheart = {
    //     item: product.upsell_products
    // };
    const [isOpen, setIsOpen] = useState(false);
    const WhatsAppPopUp =  props => {
        
        const {setIsWhatsAppPopup,handleAddToCart,setIsContinueClicked, contactNumber,whatsAppDefaultMsg} = props;
        const continueFunctionality = () => {
            //redirect to whatsApp web
            
            window.open('https://web.whatsapp.com/send?phone='+contactNumber+'&text='+encodeURIComponent(whatsAppDefaultMsg), '_blank');
            setIsContinueClicked(true);
            setIsWhatsAppPopup(false);
            setIsOpen(false);
            
        };
        const cancelFunctionality = () => {
            //close popup
            setIsWhatsAppPopup(false)
            setIsOpen(false);
        };
        return(
            <div>

                    <Button 
                    //className={classes.addToCart}
                                    onClick={continueFunctionality}
                                    type="button"
                                   // disabled={isAddToCartDisabled}
                                >
                                    <FormattedMessage
                                        id={'productFullDetail.continueAction'}
                                        defaultMessage={'Continue'}
                                    />
                                </Button>
                    <Button
                        onClick={cancelFunctionality}
                        priority="high"
                        // className={classes.checkoutButton}
                    >
                        <FormattedMessage
                            id={'productFullDetail.cancelAction'}
                            defaultMessage={'Cancel'}
                        />
                    </Button>
            </div>
        );
        
    };
    const {
        breadcrumbCategoryId,
        errorMessage,
        handleAddToCart,
        handleAddToCartAccessaries,
        handleSelectionChange,
        // isEverythingOutOfStock,
        isAddToCartDisabled,

        //isSupportedProductType,
        mediaGalleryEntries,
        productDetails,
        wishlistButtonProps,
        setCheckoutClick,
        isNeedDisplayAuth,
        isWhatsAppPopup,
        setIsWhatsAppPopup,
        //mainCartFunctionality,
        setIsContinueClicked,
        highDimensionProducts,
        highDimensionCustomer,
        currentHighDimension,
        isProductAdded
    } = talonProps;


//  console.log("highDimensionCustomer Test :" +  JSON.stringify(highDimensionCustomer));
//     console.log("currentHighDimension :" +  JSON.stringify(currentHighDimension));
    
//const contactNumber = highDimensionCustomer&& highDimensionCustomer[0] ? highDimensionCustomer[0].contact : null;
const currentProduct = currentHighDimension && currentHighDimension[0]  && currentHighDimension[0].products ? currentHighDimension[0].products : null;
const contactNumber = currentHighDimension && currentHighDimension[0]  && currentHighDimension[0].products && currentHighDimension[0].products[0] ? currentHighDimension[0].products[0].support_contact  : null;
console.log("currentProduct :" +  JSON.stringify(currentProduct));
const isProductAvailable = currentProduct ? true : false;

    const [{ isSignedIn }] = useUserContext();
    const {
        hasModal,
        handleClose,
        showCreateAccount,
        showForgotPassword,
        showMainMenu,
        showMyAccount,
        showSignIn,
        view
    } = useNavigation();
    console.log('hasmodel :'+hasModal);
    const authModal = (
        <AuthModal
            closeDrawer={handleClose}
            showCreateAccount={showCreateAccount}
            showForgotPassword={showForgotPassword}
            showMainMenu={showMainMenu}
            showMyAccount={showMyAccount}
            showSignIn={showSignIn}
            view={view}
        />
    ) ;

    const { formatMessage } = useIntl();
    const classes = mergeClasses(defaultClasses, props.classes);
    const { isDark } = useTheme();
    const isAdditionalAttributes =
        productDetails.additional_attributes &&
        Array.isArray(productDetails.additional_attributes) &&
        productDetails.additional_attributes.length > 0;
    Array.isArray(productDetails.additional_attributes) &&
        productDetails.additional_attributes.length > 0
        ? true
        : false;
    const rootWhatsAppClass = (setIsWhatsAppPopup ? classes.whatsapp_open : classes.whatsapp);
    const options = isProductConfigurable(product) ? (
        <Suspense fallback={fullPageLoadingIndicator}>
            <Options
                onSelectionChange={handleSelectionChange}
                options={product.configurable_options}
            />
        </Suspense>
    ) : null;

    const breadcrumbs = breadcrumbCategoryId ? (
        <Breadcrumbs
            categoryId={breadcrumbCategoryId}
            currentProduct={productDetails.name}
        />
    ) : null;

    // Fill a map with field/section -> error.
    const errors = new Map();
    if (errorMessage) {
        Object.keys(ERROR_MESSAGE_TO_FIELD_MAPPING).forEach(key => {
            if (errorMessage.includes(key)) {
                const target = ERROR_MESSAGE_TO_FIELD_MAPPING[key];
                const message = ERROR_FIELD_TO_MESSAGE_MAPPING[target];
                errors.set(target, message);
            }
        });

        // Handle cases where a user token is invalid or expired. Preferably
        // this would be handled elsewhere with an error code and not a string.
        if (errorMessage.includes('The current user cannot')) {
            errors.set('form', [
                new Error(
                    formatMessage({
                        id: 'productFullDetail.errorToken',
                        defaultMessage:
                            'There was a problem with your cart. Please sign in again and try adding the item once more.'
                    })
                )
            ]);
        }

        // Handle cases where a cart wasn't created properly.
        if (
            errorMessage.includes('Variable "$cartId" got invalid value null')
        ) {
            errors.set('form', [
                new Error(
                    formatMessage({
                        id: 'productFullDetail.errorCart',
                        defaultMessage:
                            'There was a problem with your cart. Please refresh the page and try adding the item once more.'
                    })
                )
            ]);
        }

        // An unknown error should still present a readable message.
        if (!errors.size) {
            errors.set('form', [
                new Error(
                    formatMessage({
                        id: 'productFullDetail.errorUnknown',
                        defaultMessage:
                            'Could not add item to cart. Please check required options and try again.'
                    })
                )
            ]);
        }
    }

    let defaultDValue = 0;

    if (
        productDetails.description !== null &&
        productDetails.description !== ''
    ) {
        defaultDValue = 0;
    } else if (isAdditionalAttributes) {
        defaultDValue = 1;
    }
    const [TabData, setTabData] = useState(defaultDValue);

    const Detailsonetab = (
        <FormattedMessage
            id={'productFullDetail.Details'}
            defaultMessage={'Details'}
        />
    );

    const Detailssecondtab = (
        <FormattedMessage
            id={'productFullDetail.productDescription'}
            defaultMessage={'Product Description '}
        />
    );

    const IMAGE_WIDTH = '90px';

    const SpecialPrice = () => {
        if (product.price_range.minimum_price.discount.percent_off !== 0) {
            return (
                <p className={classes.productPrice}>
                    <div className={classes.regularPrice}>
                        <strike>
                            {
                                <Price
                                    currencyCode={
                                        product.price_range.minimum_price
                                            .regular_price.currency
                                    }
                                    value={
                                        product.price_range.minimum_price
                                            .regular_price.value
                                    }
                                />
                            }
                        </strike>
                    </div>
                    <div className={classes.finalPrice}>
                        {
                            <Price
                                currencyCode={
                                    product.price_range.minimum_price
                                        .final_price.currency
                                }
                                value={
                                    product.price_range.minimum_price
                                        .final_price.value
                                }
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
                                    product.price_range.minimum_price
                                        .regular_price.currency
                                }
                                value={
                                    product.price_range.minimum_price
                                        .regular_price.value
                                }
                            />
                        }
                    </div>
                </p>
            );
        }
    };

   
    
    
    
   
    return (
        <Fragment>
            {breadcrumbs}
            {!isNeedDisplayAuth && 
            <>
            <Form className={classes.root} onSubmit={handleAddToCart}>
                <div className={classes.productDetailBody}>
                    <div className={classes.imageCarousel}>
                        <Carousel images={mediaGalleryEntries} />
                    </div>
                    <div>
                        <section className={classes.title}>
                            <h1 className={classes.productName}>
                                {productDetails.name}
                            </h1>
                            {<SpecialPrice />}
                        </section>
                        <FormError
                            classes={{
                                root: classes.formErrors
                            }}
                            errors={errors.get('form') || []}
                        />
                        <section className={classes.options}>{options}</section>
                        <div className={classes.cartWrap}>
                            <section className={classes.quantity}>
                                <h2 className={classes.quantityTitle}>
                                    <FormattedMessage
                                        id={'global.quantity'}
                                        defaultMessage={'Quantity'}
                                    />
                                </h2>
                                <QuantityFields
                                    classes={{ root: classes.quantityRoot }}
                                    min={1}
                                    message={errors.get('quantity')}
                                />
                            </section>
                            <section
                                className={
                                    classes.actions +
                                    ' ' +
                                    classes.wishlistContent
                                }
                            >
                                {/* {cartActionContent} */}
                                <Suspense fallback={null}>
                                    <WishlistButton {...wishlistButtonProps} />
                                </Suspense>
                            </section>
                        </div>

                        <section className={classes.cartActions}>
                            <Button className={classes.addToCart}
                                type="submit"
                                disabled={isAddToCartDisabled}
                                onClick={() => setIsOpen(true)}
                            >
                                <FormattedMessage
                                    id={'productFullDetail.cartAction'}
                                    defaultMessage={'Add to Cart'}
                                />
                            </Button>
                            <Button className={classes.addTocheckout}
                                type="submit"
                                onClick={() => setCheckoutClick(true)}
                            >
                                <Icon
                                    size={16}
                                    src={LockIcon}
                                    classes={{
                                        icon: classes.checkoutIcon
                                    }}
                                />
                                <FormattedMessage
                                    id={'miniCart.checkout'}
                                    defaultMessage={'CHECKOUT'}
                                />
                            </Button>
                        </section>
                    </div>
                </div>

                {/* <section className={classes.details}>
                    <h2 className={classes.detailsTitle}>
                        <FormattedMessage
                            id={'global.sku'}
                            defaultMessage={'SKU'}
                        />
                    </h2>
                    <strong>{productDetails.sku}</strong>
                     </section>*/}
                     {/* {console.log("isWhatsAppPopup : "+ isWhatsAppPopup)}
                     {console.log("isWhatsAppPopup isOpen : "+ isOpen)}
                     {console.log("isWhatsAppPopup isProductAvailable : "+ isProductAvailable)}
                     {console.log("isWhatsAppPopup isProductAdded : "+ isProductAdded)} */}

                     { isWhatsAppPopup && isOpen && isProductAvailable && isProductAdded &&
                     <div className={classes.rootWhatsAppClass}>
                        <div className='high-dimension-content'>
                        
                            <div className='high-dimension-productName'>
                                { 
                                    console.log("new Products :"+ JSON.stringify(highDimensionProducts))
                                }
                                
                            {highDimensionProducts && highDimensionProducts.map((item, index) => (
                                // Check if the key is equal to 1
                                
                               item.high_dimension === "1" && item.product_id == product.id.toString() ? (
                                   
                                <div key={index}>
                                    <WhatsAppModal 
                                        setIsOpen={setIsOpen}
                                        highDimensionProducts={highDimensionProducts}
                                        WhatsAppPopUp = {WhatsAppPopUp}
                                        setIsWhatsAppPopup = {setIsWhatsAppPopup}
                                        handleAddToCart = {handleAddToCart}
                                        setIsContinueClicked = {setIsContinueClicked}
                                        contactNumber = {contactNumber}
                                        product = {product}
                                        item = {item}
                                    />
                                </div>
                               ) : null
                            ))}
                            </div>
                        </div>
                    </div>
                    }
                  
            </Form>
            <div className={classes.productTabs}>
                <Tabs
                    className={classes.tabTitle}
                    value={TabData}
                    TabIndicatorProps={{
                        style: {
                            backgroundColor: '#00A344'
                        }
                    }}
                    TabIn
                    onChange={(event, newValue) => {
                        setTabData(newValue);
                    }}
                >
                    {productDetails.description != '' ? (
                        <Tab label={Detailssecondtab} value={0} />
                    ) : null}
                    {isAdditionalAttributes ? (
                        <Tab label={Detailsonetab} value={1} />
                    ) : null}
                </Tabs>
                {productDetails.description != '' && TabData === 0 && (
                    <div className={classes.productDescriptionContent}>
                        <h2 className={classes.descriptionTitle}>
                            <FormattedMessage
                                id={'productFullDetail.productDescription'}
                                defaultMessage={'Product Description'}
                            />
                        </h2>
                        <RichText
                            className={classes.productDescription}
                            content={productDetails.description}
                        />
                    </div>
                )}{' '}
                {isAdditionalAttributes && TabData === 1 && (
                    <div className={classes.productDetailContent}>
                        <h2 className={classes.detailsTitle}>
                            <FormattedMessage
                                id={'productFullDetail.Details'}
                                defaultMessage={'Details'}
                            />
                        </h2>
                        <div className={classes.productDetail}>
                            {productDetails.additional_attributes.map(
                                itemdetails => (
                                    <ul>
                                        <li className={isDark ? classes.MyListElement1_dark : classes.MyListElement1}>
                                            <span
                                                className={
                                                    classes.MyListElementspan1
                                                }
                                            >
                                                <b
                                                    className={
                                                        classes.descTitle
                                                    }
                                                >
                                                    {itemdetails.label}
                                                    {':'}
                                                </b>
                                                {itemdetails.value}
                                            </span>
                                        </li>
                                    </ul>
                                )
                            )}
                        </div>
                    </div>
                )}
            </div>
            {/*this is upsell */}
            <Similarlproducts product={product} />
            {console.log('product.related_products', product.related_products)}
            {/*product.price_range.minimum_price.discount.percent_off */}
            {product.related_products != '' ? (
                <div className={classes.relatedProduct}>
                    <h2 className={classes.descriptionTitle}>
                        <FormattedMessage
                            id={'similarlproducts.similarProductsText'}
                            defaultMessage={'Similer Product'}
                        />
                    </h2>

                    <div className={classes.relatedItemsWrapper}>
                        {product.related_products.map(itemsofaccessaries => {
                            return (
                                <Form
                                    onSubmit={() =>
                                        handleAddToCartAccessaries(
                                            itemsofaccessaries
                                        )
                                    }
                                >
                                    <div className={classes.flexcontainer}>
                                        <Link
                                            //onClick={handleLinkClick}
                                            to={resourceUrl(
                                                `/${itemsofaccessaries.url_key
                                                }${itemsofaccessaries.url_suffix ||
                                                ''}`
                                            )}
                                            className={classes.images}
                                        >
                                            <div className={classes.flexitem}>
                                                {' '}
                                                <Image
                                                    alt={'no'}
                                                    resource={
                                                        itemsofaccessaries
                                                            .thumbnail.url
                                                    }
                                                    width={IMAGE_WIDTH}
                                                />
                                            </div>

                                            <div className={classes.flexitem}>
                                                {' '}
                                                <h3>
                                                    {itemsofaccessaries.name}
                                                </h3>
                                                {itemsofaccessaries.price_range
                                                    .minimum_price.discount
                                                    .percent_off != 0 ? (
                                                    <p
                                                        className={
                                                            classes.productPrice
                                                        }
                                                    >
                                                        <div
                                                            className={
                                                                classes.regularPrice
                                                            }
                                                        >
                                                            <strike>
                                                                {
                                                                    <Price
                                                                        currencyCode={
                                                                            itemsofaccessaries
                                                                                .price_range
                                                                                .minimum_price
                                                                                .regular_price
                                                                                .currency
                                                                        }
                                                                        value={
                                                                            itemsofaccessaries
                                                                                .price_range
                                                                                .minimum_price
                                                                                .regular_price
                                                                                .value
                                                                        }
                                                                    />
                                                                }
                                                            </strike>
                                                        </div>
                                                        <div
                                                            className={
                                                                classes.finalPrice
                                                            }
                                                        >
                                                            {
                                                                <Price
                                                                    currencyCode={
                                                                        productDetails
                                                                            .price
                                                                            .currency
                                                                    }
                                                                    value={
                                                                        itemsofaccessaries
                                                                            .price_range
                                                                            .minimum_price
                                                                            .final_price
                                                                            .value
                                                                    }
                                                                />
                                                            }
                                                        </div>
                                                    </p>
                                                ) : (
                                                    <p
                                                        className={
                                                            classes.productPrice
                                                        }
                                                    >
                                                        <div
                                                            className={
                                                                classes.regularPrice
                                                            }
                                                        >
                                                            {' '}
                                                            {
                                                                <Price
                                                                    currencyCode={
                                                                        itemsofaccessaries
                                                                            .price_range
                                                                            .minimum_price
                                                                            .regular_price
                                                                            .currency
                                                                    }
                                                                    value={
                                                                        itemsofaccessaries
                                                                            .price_range
                                                                            .minimum_price
                                                                            .regular_price
                                                                            .value
                                                                    }
                                                                />
                                                            }
                                                        </div>
                                                    </p>
                                                )}
                                            </div>
                                        </Link>
                                        <button
                                            type="submit"
                                            className={classes.flexitembutton}
                                        >
                                            {' '}
                                            <Image src={addbutton} alt="no" />
                                        </button>
                                    </div>
                                </Form>
                            );
                        })}
                    </div>
                </div>
            ) : null}
            </>
            }
        { isNeedDisplayAuth && <div className='myAuthModel'> 
            <AuthModal
                closeDrawer={handleClose}
                showCreateAccount={showCreateAccount}
                showForgotPassword={showForgotPassword}
                showMainMenu={showMainMenu}
                showMyAccount={showMyAccount}
                showSignIn={showSignIn}
                view={view}
            />
        </div>   }
        </Fragment>
        
    );
};

ProductFullDetail.propTypes = {
    classes: shape({
        cartActions: string,
        description: string,
        descriptionTitle: string,
        details: string,
        detailsTitle: string,
        imageCarousel: string,
        options: string,
        productName: string,
        productPrice: string,
        regularPrice: string,
        finalPrice: string,
        wishlistContent: string,
        productDetail: string,
        productTabs: string,
        productDescription: string,
        productDescriptionContent: string,
        productDetailContent: string,
        quantity: string,
        quantityTitle: string,
        root: string,
        title: string,
        MyListElement: string,
        whatsapp_open: string,
        whatsapp: string
    }),
    product: shape({
        __typename: string,
        id: number,
        sku: string.isRequired,
        price: shape({
            regularPrice: shape({
                amount: shape({
                    currency: string.isRequired,
                    value: number.isRequired
                })
            }).isRequired
        }).isRequired,
        media_gallery_entries: arrayOf(
            shape({
                label: string,
                position: number,
                disabled: bool,
                file: string.isRequired
            })
        ),
        description: string
    }).isRequired
};

export default ProductFullDetail;
