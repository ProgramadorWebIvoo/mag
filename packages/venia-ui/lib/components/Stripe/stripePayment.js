import React from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import CheckoutForm from './checkoutForm';

const StripePayment = () => {
    const promise = loadStripe(
        'pk_test_51JwtoGIAxi5SfSuoH5H2p8fZ6egQVz5UmetDo10jo8s0jDu3fqdRLwgISLGrIc2uP4WDPbxOvUCrXKWxMjjU622N00q0mF2kMG'
    );

    return (
        <div>
            <Elements stripe={promise}>
                <CheckoutForm />
            </Elements>
        </div>
    );
};

export default StripePayment;
