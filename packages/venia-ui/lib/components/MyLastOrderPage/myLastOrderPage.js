import React, { useMemo, useEffect } from 'react';
import { useIntl, FormattedMessage } from 'react-intl';
import {
    Search as SearchIcon,
    AlertCircle as AlertCircleIcon,
    ArrowRight as SubmitIcon
} from 'react-feather';
import { shape, string } from 'prop-types';
import { Form } from 'informed';

import { useToasts } from '@magento/peregrine/lib/Toasts';
import OrderHistoryContextProvider from '@magento/peregrine/lib/talons/OrderHistoryPage/orderHistoryContext';
import { useOrderHistoryPage } from '@magento/peregrine/lib/talons/OrderHistoryPage/useOrderHistoryPage';

import { mergeClasses } from '../../classify';
import Button from '../Button';
import Icon from '../Icon';
import LoadingIndicator from '../LoadingIndicator';
import { StoreTitle } from '../Head';
import TextInput from '../TextInput';

import defaultClasses from './myLastOrderPage.css';
import OrderRow from './orderRow';
import ResetButton from './resetButton';

const errorIcon = (
    <Icon
        src={AlertCircleIcon}
        attrs={{
            width: 18
        }}
    />
);
// const searchIcon = <Icon src={SearchIcon} size={24} />;

const MyLastOrderPage = props => {
    const talonProps = useOrderHistoryPage();

    const {
        errorMessage,
        loadMoreOrders,
        handleReset,
        handleSubmit,
        getCustomerOrders,
        isLoadingData,
        isBackgroundLoading,
        isLoadingWithoutData,
        orders,
        pageInfo,
        searchText
    } = talonProps;
    const [, { addToast }] = useToasts();
    const { formatMessage } = useIntl();
    const PAGE_TITLE = formatMessage({
        id: 'myLastOrderPage.pageTitleText',
        defaultMessage: 'My Last Order'
    });
    // const SEARCH_PLACE_HOLDER = formatMessage({
    //     id: 'myLastOrderPage.search',
    //     defaultMessage: 'Search by Order Number'
    // });
    const classes = mergeClasses(defaultClasses, props.classes);

    const orderRows = useMemo(() => {
        // return orders.map.(order => {
        //     return <OrderRow key={order.id} order={order} />;
        // });
    
        if (orders != null && orders.length)
        {
            return <OrderRow key={orders[0].id} order={orders[0]} isMyLastOrder={true} getCustomerOrders={getCustomerOrders} />;
        }
        else
        {
            return<></>;         
        }
    }, [orders]);

    const pageContents = useMemo(() => {
        if (isLoadingWithoutData) {
            return <LoadingIndicator />;
        // } else if (!isBackgroundLoading && searchText && !orders.length) {
        //     return (
        //         <h3 className={classes.emptyHistoryMessage}>
        //             <FormattedMessage
        //                 id={'myLastOrderPage.invalidOrderNumber'}
        //                 defaultMessage={`Order "${searchText}" was not found.`}
        //                 values={{
        //                     number: searchText
        //                 }}
        //             />
        //         </h3>
        //     );
        } else if (!isBackgroundLoading && !orders.length) {
            return (
                <h3 className={classes.emptyHistoryMessage}>
                    <FormattedMessage
                        id={'myLastOrderPage.emptyDataMessage'}
                        defaultMessage={"You don't have any orders yet."}
                    />
                </h3>
            );
        } else {
            return <ul className={classes.myLastOrderTable}>{orderRows}</ul>;
        }
    }, [
        classes.emptyHistoryMessage,
        classes.myLastOrderTable,
        isBackgroundLoading,
        isLoadingWithoutData,
        orderRows,
        orders.length,
        searchText
    ]);

    const resetButtonElement = searchText ? (
        <ResetButton onReset={handleReset} />
    ) : null;

    const submitIcon = (
        <Icon
            src={SubmitIcon}
            size={24}
            classes={{
                icon: classes.submitIcon
            }}
        />
    );

    const pageInfoLabel = pageInfo ? (
        <FormattedMessage
            defaultMessage={'Showing {current} of {total}'}
            id={'myLastOrderPage.pageInfo'}
            values={pageInfo}
        />
    ) : null;

    // const loadMoreButton = loadMoreOrders ? (
    //     <Button
    //         classes={{ root_lowPriority: classes.loadMoreButton }}
    //         disabled={isBackgroundLoading || isLoadingWithoutData}
    //         onClick={loadMoreOrders}
    //         priority="low"
    //     >
    //         <FormattedMessage
    //             id={'myLastOrderPage.loadMore'}
    //             defaultMessage={'Load More'}
    //         />
    //     </Button>
    // ) : null;

    useEffect(() => {
        if (errorMessage) {
            addToast({
                type: 'error',
                icon: errorIcon,
                message: errorMessage,
                dismissable: true,
                timeout: 10000
            });
        }
    }, [addToast, errorMessage]);

    return (
        <OrderHistoryContextProvider>
            <div className={classes.root}>
                <StoreTitle>{PAGE_TITLE}</StoreTitle>
                <h1 className={classes.heading}>{PAGE_TITLE}</h1>
                {/* <div className={classes.filterRow}>
                    <span className={classes.pageInfo}>{pageInfoLabel}</span>
                    <Form className={classes.search} onSubmit={handleSubmit}>
                        <TextInput
                            after={resetButtonElement}
                            before={searchIcon}
                            field="search"
                            id={classes.search}
                            placeholder={SEARCH_PLACE_HOLDER}
                        />
                        <Button
                            className={classes.searchButton}
                            disabled={
                                isBackgroundLoading || isLoadingWithoutData
                            }
                            priority={'high'}
                            type="submit"
                        >
                            {submitIcon}
                        </Button>
                    </Form>
                </div> */}
                {pageContents}
                {/* {loadMoreButton} */}
            </div>
        </OrderHistoryContextProvider>
    );
};

export default MyLastOrderPage;

MyLastOrderPage.propTypes = {
    classes: shape({
        root: string,
        heading: string,
        emptyHistoryMessage: string,
        MyLastOrderTable: string,
        search: string,
        searchButton: string,
        submitIcon: string,
        // loadMoreButton: string
    })
};
