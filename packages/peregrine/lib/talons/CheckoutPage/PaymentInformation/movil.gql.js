import { gql } from '@apollo/client';

export const GET_MOVIL_CONFIG_DATA = gql`
    query storeConfigData {
        storeConfig {
            movil_step1_title
            movil_step1_description
            movil_step2_title
            movil_step2_description
            movil_warning_description
        }
    }
`;

export const SET_PAYMENT_METHOD_ON_CART = gql`
    mutation setPaymentMethodOnCart($cart_id: String!, $image1: [String]) {
        setPaymentMethodOnCart(
            input: {
                cart_id: $cart_id
                payment_method: { code: "movil", movil: { images: $image1 } }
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
    getMovilConfigQuery: GET_MOVIL_CONFIG_DATA,
    setPaymentMethodOnCartMutation: SET_PAYMENT_METHOD_ON_CART
};
