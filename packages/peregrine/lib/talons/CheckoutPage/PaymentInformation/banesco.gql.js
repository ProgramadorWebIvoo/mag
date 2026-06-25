import { gql } from '@apollo/client';

export const GET_BANESCO_CONFIG_DATA = gql`
    query storeConfigData {
        storeConfig {
            banesco_step1_title
            banesco_step1_description
            banesco_step2_title
            banesco_step2_description
        }
    }
`;

export const SET_PAYMENT_METHOD_ON_CART = gql`
    mutation setPaymentMethodOnCart($cart_id: String!, $image1: [String]) {
        setPaymentMethodOnCart(
            input: {
                cart_id: $cart_id
                payment_method: { code: "banesco", banesco: { images: $image1 } }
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
    getBanescoConfigQuery: GET_BANESCO_CONFIG_DATA,
    setPaymentMethodOnCartMutation: SET_PAYMENT_METHOD_ON_CART
};
