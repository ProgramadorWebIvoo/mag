import { gql } from '@apollo/client';

import { PriceSummaryFragment } from '@magento/peregrine/lib/talons/CartPage/PriceSummary/priceSummaryFragments.gql';
import { ShippingInformationFragment } from '../ShippingInformation/shippingInformationFragments.gql';

import {
    AvailableShippingMethodsCheckoutFragment,
    SelectedShippingMethodCheckoutFragment
} from './shippingMethodFragments.gql';

export const GET_SELECTED_AND_AVAILABLE_SHIPPING_METHODS = gql`
    query getSelectedAndAvailableShippingMethods($cartId: String!) {
        cart(cart_id: $cartId) {
            id
            ...AvailableShippingMethodsCheckoutFragment
            ...SelectedShippingMethodCheckoutFragment
            # We include the following fragments to avoid extra requeries
            # after this mutation completes. This all comes down to not
            # having ids for shipping address objects. With ids we could
            # merge results.
            ...ShippingInformationFragment
        }
    }
    ${AvailableShippingMethodsCheckoutFragment}
    ${SelectedShippingMethodCheckoutFragment}
    ${ShippingInformationFragment}
`;

export const GET_DELIVERY_DATE_INFORMATION = gql`
    query GetDeliveryDateInformation {
        deliveryTime {
            date
            slots {
                from
                to
            }
        }
    }
`;

export const SET_SHIPPING_METHOD = gql`
    mutation SetShippingMethod(
        $cartId: String!
        $shippingMethod: ShippingMethodInput!
    ) {
        setShippingMethodsOnCart(
            input: { cart_id: $cartId, shipping_methods: [$shippingMethod] }
        ) @connection(key: "setShippingMethodsOnCart") {
            cart {
                id
                # If this mutation causes "free" to become available we need to know.
                available_payment_methods {
                    code
                    title
                }
                ...SelectedShippingMethodCheckoutFragment
                ...PriceSummaryFragment
                # We include the following fragments to avoid extra requeries
                # after this mutation completes. This all comes down to not
                # having ids for shipping address objects. With ids we could
                # merge results.
                ...ShippingInformationFragment
                ...AvailableShippingMethodsCheckoutFragment
            }
        }
    }
    ${AvailableShippingMethodsCheckoutFragment}
    ${SelectedShippingMethodCheckoutFragment}
    ${PriceSummaryFragment}
    ${ShippingInformationFragment}
`;

export const SET_DELIVERY_TIME = gql`
    mutation setDeliveryTime($date: String!, $from: String!, $to: String!) {
        setDeliveryTime(date: $date, from: $from, to: $to) {
            date
            slot {
                from
                to
            }
        }
    }
`;

export const SET_PICKUP_ADDRESS_ON_CART = gql`
    mutation(
        $pickup_location_code: String!
        $cID: String!
        $fName: String!
        $lName: String!
        $telephone: String!
        $street: [String]!
        $city: String!
        $postcode: String!
        $country: String!
        $region_id: Int
    ) {
        setShippingAddressesOnCart(
            input: {
                cart_id: $cID
                shipping_addresses: [
                    {
                        address: {
                            firstname: $fName
                            lastname: $lName
                            street: $street
                            city: $city
                            postcode: $postcode
                            country_code: $country
                            region_id: $region_id
                            telephone: $telephone
                            save_in_address_book: false
                        }
                        pickup_location_code: $pickup_location_code
                    }
                ]
            }
        ) {
            cart {
                shipping_addresses {
                    pickup_location_code
                }
            }
        }
    }
`;

export const SET_PICKUP_SHIPPING_METHOD = gql`
    mutation($cart_id: String!) {
        setShippingMethodsOnCart(
            input: {
                cart_id: $cart_id
                shipping_methods: [
                    { carrier_code: "instore", method_code: "pickup" }
                ]
            }
        ) {
            cart {
                shipping_addresses {
                    selected_shipping_method {
                        carrier_code
                        carrier_title
                        method_code
                        method_title
                        amount {
                            value
                            currency
                        }
                    }
                }
            }
        }
    }
`;

export default {
    mutations: {
        setShippingMethod: SET_SHIPPING_METHOD,
        setDeliveryTimeMutation: SET_DELIVERY_TIME,
        setPickupddressesOnCart: SET_PICKUP_ADDRESS_ON_CART,
        setPickupShippingMethod: SET_PICKUP_SHIPPING_METHOD
    },
    queries: {
        getSelectedAndAvailableShippingMethods: GET_SELECTED_AND_AVAILABLE_SHIPPING_METHODS,
        getDeliveryInformationQuery: GET_DELIVERY_DATE_INFORMATION
    }
};
