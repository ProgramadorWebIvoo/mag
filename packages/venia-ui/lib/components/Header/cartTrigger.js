import React, { Fragment, Suspense } from 'react';
import { shape, string } from 'prop-types';
import { ShoppingBag as ShoppingCartIcon } from 'react-feather';
import { useIntl } from 'react-intl';

import { useCartTrigger } from '@magento/peregrine/lib/talons/Header/useCartTrigger';

import { mergeClasses } from '../../classify';
import Icon from '../Icon';
import defaultClasses from './cartTrigger.css';
import { GET_ITEM_COUNT_QUERY } from './cartTrigger.gql';

const MiniCart = React.lazy(() => import('../MiniCart'));

const CartTrigger = props => {
    const {
        handleLinkClick,
        handleTriggerClick,
        itemCount,
        miniCartRef,
        miniCartIsOpen,
        hideCartTrigger,
        setMiniCartIsOpen,
        miniCartTriggerRef
    } = useCartTrigger({
        queries: {
            getItemCountQuery: GET_ITEM_COUNT_QUERY
        }
    });

    const classes = mergeClasses(defaultClasses, props.classes);
    const { formatMessage } = useIntl();
    const buttonAriaLabel = formatMessage(
        {
            id: 'cartTrigger.ariaLabel',
            defaultMessage:
                'Toggle mini cart. You have {count} items in your cart.'
        },
        { count: itemCount }
    );
    const itemCountDisplay = itemCount > 99 ? '99+' : itemCount;
    const triggerClassName = miniCartIsOpen
        ? classes.triggerContainer_open
        : classes.triggerContainer;

    const maybeItemCounter = itemCount ? (
        <span className={classes.counter}>{itemCountDisplay}</span>
    ) : null;

    const cartTrigger = hideCartTrigger ? null : (
        // Because this button behaves differently on desktop and mobile
        // we render two buttons that differ only in their click handler
        // and control which one displays via CSS.
        <Fragment>
            <div className={triggerClassName} ref={miniCartTriggerRef}>
                <button
                    aria-label={buttonAriaLabel}
                    className={classes.trigger}
                    onClick={handleTriggerClick}
                >
                    {/* <Icon src={ShoppingCartIcon} /> */}
                    {maybeItemCounter}
                </button>
            </div>
            <button
                aria-label={buttonAriaLabel}
                className={classes.link}
                onClick={handleLinkClick}
            >
                {/* <Icon src={ShoppingCartIcon} /> */}
                <svg width="70" height="65" viewBox="0 0 70 75" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g filter="url(#filter0_d_8240_3402)">
                        <path d="M18.7425 27.5998C18.8645 26.0384 20.1672 24.8335 21.7334 24.8335H48.2672C49.8335 24.8335 51.1361 26.0384 51.2581 27.5998L53.081 50.9332C53.2172 52.6768 51.8391 54.1668 50.0901 54.1668H19.9105C18.1616 54.1668 16.7834 52.6768 16.9196 50.9332L18.7425 27.5998Z" fill="#BCC1C3" />
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M23.084 24.8334C23.084 18.252 28.4193 12.9167 35.0007 12.9167C41.582 12.9167 46.9173 18.252 46.9173 24.8334V34.0001C46.9173 35.5189 45.6861 36.7501 44.1673 36.7501C42.6485 36.7501 41.4173 35.5189 41.4173 34.0001V24.8334C41.4173 21.2896 38.5445 18.4167 35.0007 18.4167C31.4568 18.4167 28.584 21.2896 28.584 24.8334V34.0001C28.584 35.5189 27.3528 36.7501 25.834 36.7501C24.3152 36.7501 23.084 35.5189 23.084 34.0001V24.8334Z" fill="#EDEDED" />
                    </g>
                    <defs>
                        <filter id="filter0_d_8240_3402" x="-3" y="0" width="76" height="76" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                            <feFlood flood-opacity="0" result="BackgroundImageFix" />
                            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                            <feOffset dy="4" />
                            <feGaussianBlur stdDeviation="8" />
                            <feColorMatrix type="matrix" values="0 0 0 0 0.764706 0 0 0 0 0.784314 0 0 0 0 0.329412 0 0 0 0.2 0" />
                            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_8240_3402" />
                            <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_8240_3402" result="shape" />
                        </filter>
                    </defs>
                </svg>
                {maybeItemCounter}
            </button>
            <Suspense fallback={null}>
                <MiniCart
                    isOpen={miniCartIsOpen}
                    setIsOpen={setMiniCartIsOpen}
                    ref={miniCartRef}
                />
            </Suspense>
        </Fragment>
    );

    return cartTrigger;
};

export default CartTrigger;

CartTrigger.propTypes = {
    classes: shape({
        counter: string,
        link: string,
        openIndicator: string,
        root: string,
        trigger: string,
        triggerContainer: string
    })
};
