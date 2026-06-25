import { gql } from '@apollo/client';
import { AccountInformationPageFragment } from './accountInformationPageFragment.gql';

export const SET_CUSTOMER_INFORMATION = gql`
    mutation SetCustomerInformation($customerInput: CustomerInput!) {
        updateCustomer(input: $customerInput)
            @connection(key: "updateCustomer") {
            customer {
                id
                ...AccountInformationPageFragment
            }
        }
    }
    ${AccountInformationPageFragment}
`;

export const SET_CUSTOMER_PERSONAL_INFORMATION = gql`
    mutation SetCustomerPersonalInformation($customerUpdateInput: CustomerUpdateInput!) {
        updateCustomerV2(input: $customerUpdateInput)
            @connection(key: "updateCustomerV2") {
            customer {
                id
                ...AccountInformationPageFragment
            }
        }
    }
    ${AccountInformationPageFragment}
`;

export const CHANGE_CUSTOMER_PASSWORD = gql`
    mutation ChangeCustomerPassword(
        $currentPassword: String!
        $newPassword: String!
    ) {
        changeCustomerPassword(
            currentPassword: $currentPassword
            newPassword: $newPassword
        ) @connection(key: "changeCustomerPassword") {
            id
            email
        }
    }
`;

export const DELETE_CUSTOMER_ACCOUNT = gql`
    mutation DeleteCustomer{
        deleteCustomer {
            result
            message
        }
    }
`;

export const GET_CUSTOMER_INFORMATION = gql`
    query GetCustomerInformation {
        customer {
            id
            ...AccountInformationPageFragment
        }
    }
    ${AccountInformationPageFragment}
`;

export default {
    mutations: {
        setCustomerInformationMutation: SET_CUSTOMER_INFORMATION,
        setCustomerPersonalInformationMutation: SET_CUSTOMER_PERSONAL_INFORMATION,
        changeCustomerPasswordMutation: CHANGE_CUSTOMER_PASSWORD,
        deleteCustomerAccountMutation: DELETE_CUSTOMER_ACCOUNT
    },
    queries: {
        getCustomerInformationQuery: GET_CUSTOMER_INFORMATION
    }
};
