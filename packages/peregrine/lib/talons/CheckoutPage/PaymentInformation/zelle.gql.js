import { gql } from '@apollo/client';

export const GET_ZELLE_CONFIG_DATA = gql`
    query storeConfigData {
        storeConfig {
            zelle_step1_title
            zelle_step1_description
            zelle_step2_title
            zelle_step2_description
        }
    }
`;

// export const SET_PAYMENT_METHOD_ON_CART = gql`
//     mutation setPaymentMethodOnCart(
//         $cart_id: String!
//         $payment_methodCode: String!
//         $image1: [String]
//          ) {
//         setPaymentMethodOnCart(
//             input: {
//                 cart_id: $cartId
//                 payment_method: { code: "zelle", zelle: { images: $image1 } }
//             }
//         ) @connection(key: "setPaymentMethodOnCart") {
//             cart {
//                 id
//                 selected_payment_method {
//                     code
//                     title
//                 }
//             }
//         }
//     }
// `;

export const SET_PAYMENT_METHOD_ON_CART = gql`
mutation setPaymentMethodOnCart($cart_id: String!, $image1: [String]) {
        setPaymentMethodOnCart(
            input: {
                cart_id: $cart_id
                payment_method: { code: "zelle", zelle: { images: $image1 } }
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
    getZelleConfigQuery: GET_ZELLE_CONFIG_DATA,
    setPaymentMethodOnCartMutation: SET_PAYMENT_METHOD_ON_CART
};
