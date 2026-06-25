import { gql } from '@apollo/client';

import { SET_CUSTOMER_ADDRESS_ON_CART } from '../ShippingInformation/shippingInformation.gql';
import { CustomerAddressFragment } from './addressBookFragments.gql';
import { ShippingInformationFragment, CustomerCityFragment  } from '../ShippingInformation/shippingInformationFragments.gql';

export const GET_CUSTOMER_ADDRESSES = gql`
    query GetCustomerAddresses {
        customer {
            id
            addresses {
                id
                ...CustomerAddressFragment
            }
        }
    }
    ${CustomerAddressFragment}
`;

export const GET_CUSTOMER_CART_ADDRESS = gql`
    query GetCustomerCartAddress {
        customerCart {
            id
            ...ShippingInformationFragment
        }
    }
    ${ShippingInformationFragment}
`;

export const GET_CITY_ADDRESSES = gql`
    query GetCustomerCityForAddressBook {
        nearestCityList {
            ...CustomerCityFragment
        
        }
    }
    ${CustomerCityFragment}
`;

export default {
    mutations: {
        setCustomerAddressOnCartMutation: SET_CUSTOMER_ADDRESS_ON_CART
    },
    queries: {
        getCustomerAddressesQuery: GET_CUSTOMER_ADDRESSES,
        getCustomerCartAddressQuery: GET_CUSTOMER_CART_ADDRESS,
        getCustomerCityAddressesQuery: GET_CITY_ADDRESSES
    }
};
