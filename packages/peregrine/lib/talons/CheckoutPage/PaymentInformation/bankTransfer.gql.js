import { gql } from '@apollo/client';

export const GET_BANK_TRANSFER_CONFIG_DATA = gql`
    query storeConfigData {
        storeConfig {
            hs_bank_transfer_step1_title
            hs_bank_transfer_step1_description
            hs_bank_transfer_step2_title
            hs_bank_transfer_step2_description
            hs_bank_transfer_warning_description
        }
    }
`;

// export const SET_PAYMENT_METHOD_ON_CART = gql`
//     mutation setPaymentMethodOnCart(
//         $cartId: String!
//         $document_id: String!
//         $image1: [String]        
//          ) {
//         setPaymentMethodOnCart(
//             input: {
//                 cart_id: $cartId
//                 payment_method: {
//                     code: "hs_bank_transfer"
//                     hs_bank_transfer: {images: $image1, document_id: $document_id}
//                   }
//             }
//         ) @connection(key: "setPaymentMethodOnCart") {
//             cart {
//                 selected_payment_method {
//                     code
//                     title
//                 }
//             }
//         }
//     }
// `;

export const SET_PAYMENT_METHOD_ON_CART = gql`
    mutation setPaymentMethodOnCart($cart_id: String!, $image1: [String], $document_id: String!) {
        setPaymentMethodOnCart(
            input: {
                cart_id: $cart_id
                payment_method: { code: "hs_bank_transfer", hs_bank_transfer: { images: $image1, document_id: $document_id } }
            }
        ) @connection(key: "setPaymentMethodOnCart") {
            cart {
                id
                selected_payment_method {
                    code
                    title
                }
            }
        }
    }
`;

export default {
    getBankTansferConfigQuery: GET_BANK_TRANSFER_CONFIG_DATA,
    setPaymentMethodOnCartMutation: SET_PAYMENT_METHOD_ON_CART
};
