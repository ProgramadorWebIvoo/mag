import React, { Fragment, useEffect, useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { AlertCircle as AlertCircleIcon } from 'react-feather';
import { Link } from 'react-router-dom';
import { useUserContext } from '../../../../peregrine/lib/context/user';
import { useWindowSize, useToasts } from '@magento/peregrine';
import {
    CHECKOUT_STEP,
    useCheckoutPage
} from '@magento/peregrine/lib/talons/CheckoutPage/useCheckoutPage';
import { useNavigation } from '@magento/peregrine/lib/talons/Navigation/useNavigation';
import { mergeClasses } from '../../classify';
import Button from '../Button';
import { StoreTitle } from '../Head';
import Icon from '../Icon';
import { fullPageLoadingIndicator } from '../LoadingIndicator';
import StockStatusMessage from '../StockStatusMessage';
import FormError from '../FormError';
import AddressBook from './AddressBook';
import GuestSignIn from './GuestSignIn';
import OrderSummary from './OrderSummary';
import PaymentInformation from './PaymentInformation';
import payments from './PaymentInformation/paymentMethodCollection';
import PriceAdjustments from './PriceAdjustments';
import DeliveryDate from './DeliveryDate/deliveryDate';
import ShippingMethod from './ShippingMethod';
import ShippingInformation from './ShippingInformation';
import OrderConfirmationPage from './OrderConfirmationPage';
import ItemsReview from './ItemsReview';
import AuthModal from '../AuthModal';
import defaultClasses from './checkoutPage.css';
import { gql, useLazyQuery } from '@apollo/client';
import Dialog from '../Dialog';
import Stripe from '../Stripe';
import { setPageView } from '@magento/venia-ui/lib/components/GoogleAnalytics/googleAnalytics';

const errorIcon = <Icon src={AlertCircleIcon} size={20} />;

export const cartInventory = gql`
    query {
        cartInventory {
            is_delivery_available
            is_pickup_available
            available_pickup_locations {
                street
                city
                country_id
                pickup_location_code
                latitude
                longitude
                contact_name
                description
                phone
                postcode
                store_image
            }
        }
    }
`;

const CheckoutPage = props => {
    const { classes: propClasses } = props;
    const { formatMessage } = useIntl();
    const talonProps = useCheckoutPage();

    const [{ isSignedIn }] = useUserContext();

    console.log('isSignedIn', isSignedIn);

    //setPageView Title
    useEffect(() => { setPageView('Checkout') }, []);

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

    const authModal = hasModal ? (
        <AuthModal
            closeDrawer={handleClose}
            showCreateAccount={showCreateAccount}
            showForgotPassword={showForgotPassword}
            showMainMenu={showMainMenu}
            showMyAccount={showMyAccount}
            showSignIn={showSignIn}
            view={view}
        />
    ) : null;


    useEffect(() => {
        if (!isSignedIn) {
            showSignIn();
        }
    }, [isSignedIn, showSignIn]);

    const {
        /**
         * Enum, one of:
         * SHIPPING_ADDRESS, SHIPPING_METHOD, PAYMENT, REVIEW
         */
        activeContent,
        availablePaymentMethods,
        cartItems,
        checkoutStep,
        customer,
        error,
        handlePlaceOrder,
        hasError,
        isCartEmpty,
        isGuestCheckout,
        isLoading,
        isUpdating,
        orderDetailsData,
        orderDetailsLoading,
        orderNumber,
        placeOrderLoading,
        setCheckoutStep,
        setIsUpdating,
        setShippingInformationDone,
        setShippingMethodDone,
        setPaymentInformationDone,
        resetReviewOrderButtonClicked,
        handleReviewOrder,
        reviewOrderButtonClicked,
        toggleAddressBookContent,
        toggleSignInContent,
        isShippingMethodSelected,
        isDeliveryDateSelected,
        setIsShippingMethodSelected,
        setIsDeliveryDateSelected
    } = talonProps;

    const [, { addToast }] = useToasts();

    const [
        GetcartInventory,
        { loading: CartLoading, error: CartError, data: CartInvData }
    ] = useLazyQuery(cartInventory, { fetchPolicy: 'no-cache' });

    useEffect(() => {
        GetcartInventory();
    }, [GetcartInventory]);

    console.log('CartInvData', CartInvData);

    const [isStripePayment, setIsStripePayment] = useState(false);
    const [stripeModal, setStripeModal] = useState(false);
    const [paymentFee, setPaymentFee] = useState('');

    console.log('isStripePayment', isStripePayment);

    useEffect(() => {
        if (hasError) {
            const message =
                error && error.message
                    ? error.message
                    : formatMessage({
                        id: 'checkoutPage.errorSubmit',
                        defaultMessage:
                            'Oops! An error occurred while submitting. Please try again.'
                    });
            addToast({
                type: 'error',
                icon: errorIcon,
                message,
                dismissable: true,
                timeout: 7000
            });

            if (process.env.NODE_ENV !== 'production') {
                console.error(error);
            }
        }
    }, [addToast, error, formatMessage, hasError]);

    const classes = mergeClasses(defaultClasses, propClasses);

    const windowSize = useWindowSize();
    const isMobile = windowSize.innerWidth <= 960;

    let checkoutContent;

    const heading = isGuestCheckout
        ? formatMessage({
            id: 'checkoutPage.guestCheckout',
            defaultMessage: 'Guest Checkout'
        })
        : formatMessage({
            id: 'checkoutPage.checkout',
            defaultMessage: 'Checkout'
        });

    if (orderNumber && orderDetailsData) {
        return (
            <OrderConfirmationPage
                data={orderDetailsData}
                orderNumber={orderNumber}
            />
        );
    } else if (isLoading) {
        return fullPageLoadingIndicator;
    } else if (isCartEmpty) {
        checkoutContent = (
            <div className={classes.empty_cart_container}>
                <div className={classes.heading_container}>
                    <h1 className={classes.heading}>{heading}</h1>
                </div>
                <h3>
                    <FormattedMessage
                        id={'checkoutPage.emptyMessage'}
                        defaultMessage={'There are no items in your cart.'}
                    />
                </h3>
            </div>
        );
    } else {
        const signInContainerElement = isGuestCheckout ? (
            <div className={classes.signInContainer}>
                <span className={classes.signInLabel}>
                    <FormattedMessage
                        id={'checkoutPage.signInLabel'}
                        defaultMessage={'Sign in for Express Checkout'}
                    />
                </span>
                <Button
                    className={classes.signInButton}
                    onClick={toggleSignInContent}
                    priority="normal"
                >
                    <FormattedMessage
                        id={'checkoutPage.signInButton'}
                        defaultMessage={'Sign In'}
                    />
                </Button>
            </div>
        ) : null;

        const shippingMethodSection =
            checkoutStep >= CHECKOUT_STEP.SHIPPING_METHOD ? (
                <ShippingMethod
                    pageIsUpdating={isUpdating}
                    onSave={setShippingMethodDone}
                    setPageIsUpdating={setIsUpdating}
                    data={
                        CartInvData &&
                        CartInvData.cartInventory.available_pickup_locations.filter(
                            item =>
                                item.latitude !== null && item.longitude != null
                        )
                    }
                    cartError={CartError}
                    setIsShippingMethodSelected={setIsShippingMethodSelected}
                />
            ) : (
                <h3 className={classes.shipping_method_heading}>
                    <FormattedMessage
                        id={'checkoutPage.shippingMethodStep'}
                        defaultMessage={'2. Shipping Method'}
                    />
                </h3>
            );

        const deliveryDateSection =
            checkoutStep >= CHECKOUT_STEP.SHIPPING_METHOD ? (
                <DeliveryDate
                    pageIsUpdating={isUpdating}
                    onSave={setShippingMethodDone}
                    setPageIsUpdating={setIsUpdating}
                    setIsDeliveryDateSelected={setIsDeliveryDateSelected}
                />
            ) : (
                <h3 className={classes.shipping_method_heading}>
                    <FormattedMessage
                        id={'checkoutPage.deliveryDateStep'}
                        defaultMessage={'2. Delivery Date'}
                    />
                </h3>
            );

        const formErrors = [];
        const paymentMethods = Object.keys(payments);

        // If we have an implementation, or if this is a "zero" checkout,
        // we can allow checkout to proceed.
        const isPaymentAvailable = !!availablePaymentMethods.find(
            ({ code }) => code === 'free' || paymentMethods.includes(code)
        );

        console.log('isPaymentAvailable :: ', isPaymentAvailable);
        if (!isPaymentAvailable) {
            formErrors.push(
                new Error(
                    formatMessage({
                        id: 'checkoutPage.noPaymentAvailable',
                        defaultMessage: 'Payment is currently unavailable.'
                    })
                )
            );
        }

        const paymentInformationSection =
            checkoutStep >= CHECKOUT_STEP.PAYMENT ? (
                <PaymentInformation
                    onSave={setPaymentInformationDone}
                    checkoutError={error}
                    resetShouldSubmit={resetReviewOrderButtonClicked}
                    setCheckoutStep={setCheckoutStep}
                    shouldSubmit={reviewOrderButtonClicked}
                    setPaymentFee={setPaymentFee}
                    setIsStripePayment={setIsStripePayment}
                />
            ) : (
                <h3 className={classes.payment_information_heading}>
                    <FormattedMessage
                        id={'checkoutPage.paymentInformationStep'}
                        defaultMessage={'3. Payment Information'}
                    />
                </h3>
            );

        const priceAdjustmentsSection =
            checkoutStep === CHECKOUT_STEP.PAYMENT ? (
                <div className={classes.price_adjustments_container}>
                    <PriceAdjustments setPageIsUpdating={setIsUpdating} />
                </div>
            ) : null;

        const reviewOrderButton =
            checkoutStep === CHECKOUT_STEP.PAYMENT ? (
                <Button
                    onClick={handleReviewOrder}
                    priority="high"
                    className={classes.review_order_button}
                    disabled={
                        reviewOrderButtonClicked ||
                        isUpdating ||
                        !isPaymentAvailable ||
                        !isShippingMethodSelected ||
                        !isDeliveryDateSelected
                    }
                >
                    <FormattedMessage
                        id={'checkoutPage.reviewOrder'}
                        defaultMessage={'Review Order'}
                    />
                </Button>
            ) : null;

        const stripePaymentButton =
            checkoutStep === CHECKOUT_STEP.PAYMENT ? (
                <Button
                    onClick={() => setStripeModal(true)}
                    priority="high"
                    className={classes.review_order_button}
                    disabled={
                        reviewOrderButtonClicked ||
                        isUpdating ||
                        !isPaymentAvailable ||
                        !isShippingMethodSelected ||
                        !isDeliveryDateSelected
                    }
                >
                    <FormattedMessage
                        id={'checkoutPage.placeOrder'}
                        defaultMessage={'Place Order'}
                    />
                </Button>
            ) : null;

        const itemsReview =
            checkoutStep === CHECKOUT_STEP.REVIEW ? (
                <div className={classes.items_review_container}>
                    <ItemsReview />
                </div>
            ) : null;

        const placeOrderButton =
            checkoutStep === CHECKOUT_STEP.REVIEW ? (
                <Button
                    onClick={handlePlaceOrder}
                    priority="high"
                    className={classes.place_order_button}
                    disabled={
                        isUpdating || placeOrderLoading || orderDetailsLoading
                    }
                >
                    <FormattedMessage
                        id={'checkoutPage.placeOrder'}
                        defaultMessage={'Place Order'}
                    />
                </Button>
            ) : null;

        // If we're on mobile we should only render price summary in/after review.
        const shouldRenderPriceSummary = !(
            isMobile && checkoutStep < CHECKOUT_STEP.REVIEW
        );

        const orderSummary = shouldRenderPriceSummary ? (
            <div className={classes.summaryContainer}>
                <OrderSummary paymentFee={paymentFee} isUpdating={isUpdating} />
            </div>
        ) : null;

        let headerText;

        if (isGuestCheckout) {
            headerText = formatMessage({
                id: 'checkoutPage.guestCheckout',
                defaultMessage: 'Guest Checkout'
            });
        } else if (customer.default_shipping) {
            headerText = formatMessage({
                id: 'checkoutPage.reviewAndPlaceOrder',
                defaultMessage: 'Review and Place Order'
            });
        } else {
            headerText = formatMessage(
                { id: 'checkoutPage.greeting', defaultMessage: 'Welcome' },
                { firstname: customer.firstname }
            );
        }

        const checkoutContentClass =
            activeContent === 'checkout'
                ? classes.checkoutContent
                : classes.checkoutContent_hidden;

        const stockStatusMessageElement = (
            <Fragment>
                <FormattedMessage
                    id={'checkoutPage.stockStatusMessage'}
                    defaultMessage={
                        'An item in your cart is currently out-of-stock and must be removed in order to Checkout. Please return to your cart to remove the item.'
                    }
                />
                <Link className={classes.cartLink} to={'/cart'}>
                    <FormattedMessage
                        id={'checkoutPage.returnToCart'}
                        defaultMessage={'Return to Cart'}
                    />
                </Link>
            </Fragment>
        );
        checkoutContent = (
            <div className={checkoutContentClass}>
                <div className={classes.heading_container}>
                    <FormError
                        classes={{
                            root: classes.formErrors
                        }}
                        errors={formErrors}
                    />
                    <StockStatusMessage
                        cartItems={cartItems}
                        message={stockStatusMessageElement}
                    />
                    <h1 className={classes.heading}>{headerText}</h1>
                </div>
                {signInContainerElement}
                <div className={classes.shipping_information_container}>
                    <ShippingInformation
                        onSave={setShippingInformationDone}
                        toggleActiveContent={toggleAddressBookContent}
                    />
                </div>
                <div className={classes.shipping_method_container}>
                    {shippingMethodSection}
                </div>
                {/* Start delivery date */}
                <div className={classes.shipping_method_container}>
                    {deliveryDateSection}
                </div>
                {/* end delivery date */}
                <div className={classes.payment_information_container}>
                    {paymentInformationSection}
                </div>
                {priceAdjustmentsSection}
                {isStripePayment ? stripePaymentButton : reviewOrderButton}
                {itemsReview}
                {orderSummary}
                {placeOrderButton}
                {stripeModal && (
                    <Dialog
                        classes={{ body: classes.editAccountModalBody }}
                        // confirmText={'Save'}
                        isOpen={stripeModal}
                        onCancel={() => setStripeModal(false)}
                        // onConfirm={() => setStripeModal(false)}
                        // shouldDisableAllButtons={isDisabled}
                        // shouldDisableConfirmButton={isDisabled}
                        shouldUnmountOnHide={true}
                        title={formatMessage({
                            id: 'accountInformationPage.editAccount',
                            defaultMessage: 'Edit Account Information'
                        })}
                    >
                        <Stripe />
                    </Dialog>
                )}
            </div>
        );
    }

    const addressBookElement = !isGuestCheckout ? (
        <AddressBook
            activeContent={activeContent}
            toggleActiveContent={toggleAddressBookContent}
        />
    ) : null;

    const signInElement = isGuestCheckout ? (
        <GuestSignIn
            isActive={activeContent === 'signIn'}
            toggleActiveContent={toggleSignInContent}
        />
    ) : null;

    return (
        <div className={classes.root}>
            <StoreTitle>
                {formatMessage({
                    id: 'checkoutPage.titleCheckout',
                    defaultMessage: 'Checkout'
                })}
            </StoreTitle>
            {isSignedIn ? (
                <>
                    {checkoutContent}
                    {addressBookElement}
                    {signInElement}
                </>
            ) : (<div>{authModal}</div>)}
        </div>
    );
};

export default CheckoutPage;
