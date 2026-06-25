import React, { useEffect, useState } from 'react';
import { shape, string, number, arrayOf } from 'prop-types';
import { useIntl } from 'react-intl';
import { useLazyQuery, gql } from '@apollo/client';
import Image from '../Image';
import * as _ from 'lodash';
import { Link, resourceUrl } from '@magento/venia-drivers';
import { mergeClasses } from '../../classify';
import defaultClasses from './myOrderPage.css';
import { useUserContext } from '@magento/peregrine/lib/context/user';
import { fullPageLoadingIndicator } from '../LoadingIndicator';
import { useTheme } from '../App/theme';

export const CustomerOrderProducts = gql`
    query customer {
        customer {
            orders {
                items {
                    increment_id
                    items {
                        product_sku
                        product_name
                        product_thumbnail
                        product_small_image
                        quantity_ordered
                        product_sale_price {
                            value
                            currency
                        }
                        product_url_key
                    }
                }
            }
        }
    }
`;

const MyOrderPage = props => {
    const classes = mergeClasses(defaultClasses, props.classes);
    const { isDark } = useTheme();
    const [{ isSignedIn }] = useUserContext();
    const [orderLists, setOrderLists] = useState([]);
    const [OrderList, { loading, error, data }] = useLazyQuery(
        CustomerOrderProducts,
        {
            fetchPolicy: 'no-cache'
        }
    );

    console.log('data', data);
    const { formatMessage } = useIntl();
    useEffect(() => {
        if (isSignedIn) {
            OrderList();
        }
    }, [OrderList, isSignedIn]);

    useEffect(() => {
        if (
            data &&
            data.customer &&
            data.customer.orders &&
            data.customer.orders.items &&
            data.customer.orders.items.length
        ) {
            let itemsList = [];
            let productList = data.customer.orders.items;

            productList.map(obj => {
                if (obj.items.length > 0) {
                    itemsList.push(...obj.items);
                }
            });

            let uniqueItemList = itemsList.filter(
                (value, index, self) =>
                    index ===
                    self.findIndex(p => p.product_sku === value.product_sku)
            );

            console.log('MY PRODUCTS uniqueItemList ::: ', uniqueItemList);
            setOrderLists(uniqueItemList);

            // setOrderLists(data.customer.orders.items);
        }
    }, [data]);

    if (loading) {
        return fullPageLoadingIndicator;
    }

    return (
        <div className={classes.root}>
            <div className={isDark ? classes.productsTitle_dark : classes.productsTitle}>
                {formatMessage({
                    id: 'accountMenu.myProductsLink',
                    defaultMessage: 'My Products'
                })}{' '}
            </div>
            {orderLists.length > 0 ? (
                <div className={classes.myproductsList}>
                    {orderLists.map((order = {}) => (
                        <div
                            className={classes.productsDescription}
                            key={order.product_sku}
                        >
                            <Link
                                to={resourceUrl(
                                    `/${order.product_url_key}.html`
                                )}
                            >
                                <Image
                                    className={classes.productsImage}
                                    alt={'img'}
                                    resource={order.product_small_image}
                                />
                                {console.log('order', order.product_url_key)}
                                <div className={classes.productShortDetails}>
                                    <h2>{order.product_name}</h2>
                                    <h5>
                                        $:{' '}
                                        {order.product_sale_price &&
                                            order.product_sale_price.value}
                                    </h5>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            ) : (
                'No Orders Found'
            )}
        </div>
    );
};

export default MyOrderPage;
