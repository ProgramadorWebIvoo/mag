import { useCallback, useEffect, useState } from 'react';
import { useLazyQuery } from '@apollo/client';
import mergeOperations from '../../util/shallowMerge';
import defaultOperations from './wishlist.gql';
import { setPageView } from '@magento/venia-ui/lib/components/GoogleAnalytics/googleAnalytics';

/**
 * @function
 * @param {String} props.wishlistId The ID of the wishlist this item belongs to
 * @para  {itemsCount} props.itemsCount The items count fo the list.
 * @param {Boolean} props.isCollapsed state of is visable
 * @returns {WishListProps}
 */
export const useWishlist = (props = {}) => {
    const { id, itemsCount, isCollapsed } = props;
    const operations = mergeOperations(defaultOperations, props.operations);

    //setPageView Title
    useEffect(() => { setPageView('WishtList') }, []);

    const [page, setPage] = useState(1);
    const [isOpen, setIsOpen] = useState(!isCollapsed);
    const [isFetchingMore, setIsFetchingMore] = useState(false);
    const [items, setItems] = useState([]);

    const [fetchWishlistItems, queryResult] = useLazyQuery(
        operations.getCustomerWishlistItems,
        {
            fetchPolicy: 'cache-and-network',
            nextFetchPolicy: 'cache-first',
            variables: {
                id,
                currentPage: 1
            }
        }
    );
    const { data, error, loading, fetchMore } = queryResult;

    console.log('pagination', data);

    const handleContentToggle = () => {
        setIsOpen(currentValue => !currentValue);
    };

    const handleLoadMore = useCallback(async () => {
        setIsFetchingMore(true);
        const currentPage = page + 1;
        const { data } = await fetchMore({
            variables: {
                id,
                currentPage
            }
        });

        if (
            data &&
            data.customer &&
            data.customer.wishlist_v2 &&
            data.customer.wishlist_v2.items_v2 &&
            data.customer.wishlist_v2.items_v2.items &&
            data.customer.wishlist_v2.items_v2.items.length
        ) {
            setItems(prev => [
                ...prev,
                ...data.customer.wishlist_v2.items_v2.items
            ]);
            setPage(currentPage);
        }
        console.log('data>>>>>>>>>>>>', data);

        setIsFetchingMore(false);
    }, [id, fetchMore, page, setItems]);

    useEffect(() => {
        setPage(1);

        if (itemsCount >= 1 && isOpen === true) {
            // if (itemsCount >= 1 && isOpen === true && !data) { data was causing problem
            fetchWishlistItems();
        }
    }, [itemsCount, isOpen, fetchWishlistItems, data]);

    useEffect(() => {
        if (
            data &&
            data.customer &&
            data.customer.wishlist_v2 &&
            data.customer.wishlist_v2.items_v2 &&
            data.customer.wishlist_v2.items_v2.items &&
            data.customer.wishlist_v2.items_v2.items.length
        ) {
            setItems([...data.customer.wishlist_v2.items_v2.items]);
        } else {
            setItems([]);
        }
    }, [data]);

    // const items =
    //     data && data.customer.wishlist_v2.items_v2.items
    //         ? data.customer.wishlist_v2.items_v2.items
    //         : [];

    console.log('data', items);

    return {
        handleContentToggle,
        isOpen,
        items,
        error,
        isLoading: !!loading,
        isFetchingMore,
        handleLoadMore
    };
};

/**
 * JSDoc type definitions
 */

/**
 * Props data to use when rendering the Wishlist component.
 *
 * @typedef {Object} WishListProps
 *
 * @property {Function} handleContentToggle Callback to handle list expand toggle
 * @property {Boolean} isOpen Boolean which represents if the content is expanded or not
 * @property {Array} items list of items
 * @property {Boolean} isLoading Boolean which represents if is in loading state
 * @property {Boolean} isFetchingMore Boolean which represents if is in loading more state
 * @property {Function} handleLoadMore Callback to load more items
 */
