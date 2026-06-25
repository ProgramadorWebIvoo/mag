// import { useCallback, useEffect, useRef } from 'react';
// import { useEventingContext } from '@magento/peregrine/lib/context/eventing';
// import { useIntersectionObserver } from '@magento/peregrine/lib/hooks/useIntersectionObserver';

export const useGalleryItem = props => {
    const { item } = props; // , storeConfig

    // const [, { dispatch }] = useEventingContext();
    // const intersectionObserver = useIntersectionObserver();

    // const finalPrice = item?.price_range?.maximum_price?.final_price?.value;
    // const discountAmount =
    //     item?.price_range?.maximum_price?.discount?.amount_off;
    // const currencyCode =
    //     item?.price_range?.maximum_price?.final_price?.currency;

    // const handleLinkClick = useCallback(() => {
    //     dispatch({
    //         type: 'PRODUCT_CLICK',
    //         payload: {
    //             name: item.name,
    //             sku: item.sku,
    //             priceTotal: finalPrice,
    //             discountAmount,
    //             currencyCode,
    //             selectedOptions: null
    //         }
    //     });
    // }, [currencyCode, discountAmount, dispatch, finalPrice, item]);

    // const wishlistButtonProps =
    //     storeConfig && storeConfig.magento_wishlist_general_is_enabled === '1'
    //     ? {
    //           item: {
    //               sku: item.sku,
    //               quantity: 1
    //           },
    //           storeConfig
    //       }
    //     : null;

    const wishlistButtonProps = {
        // afterAdd: 1,
        // beforeAdd: 0,
        item: {
            sku: item.sku,
            quantity: 1
        }
    };

    // const itemRef = useRef(null);

    // const contextRef = useRef({
    //     dispatched: false,
    //     timeOutId: null
    // });

    // useEffect(() => {
    //     if (
    //         typeof intersectionObserver === 'undefined' ||
    //         !item ||
    //         contextRef.current.dispatched
    //     ) {
    //         return;
    //     }
    //     const htmlElement = itemRef.current;
    //     const onIntersection = entries => {
    //         if (entries[0].isIntersecting) {
    //             contextRef.current.timeOutId = setTimeout(() => {
    //                 observer.unobserve(htmlElement);
    //                 dispatch({
    //                     type: 'PRODUCT_IMPRESSION',
    //                     payload: {
    //                         name: item.name,
    //                         sku: item.sku,
    //                         priceTotal: finalPrice,
    //                         discountAmount,
    //                         currencyCode,
    //                         selectedOptions: null
    //                     }
    //                 });
    //                 contextRef.current.dispatched = true;
    //             }, 500);
    //         } else {
    //             clearTimeout(contextRef.current.timeOutId);
    //         }
    //     };
    //     const observer = new intersectionObserver(onIntersection, {
    //         threshold: 0.9
    //     });
    //     observer.observe(htmlElement);
    //     return () => {
    //         if (htmlElement) {
    //             observer.unobserve(htmlElement);
    //         }
    //     };
    // }, [
    //     currencyCode,
    //     discountAmount,
    //     dispatch,
    //     finalPrice,
    //     intersectionObserver,
    //     item
    // ]);

    return {
        ...props,
        // itemRef,
        // handleLinkClick,
        wishlistButtonProps
    };
};
