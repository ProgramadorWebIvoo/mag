import React from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import StripeForm from './StripeForm';
import defaultClasses from './stripeCard.css';

// Make sure to call `loadStripe` outside of a component’s render to avoid
// recreating the `Stripe` object on every render.
const stripePromise = loadStripe(
    'pk_test_51JwtoGIAxi5SfSuoH5H2p8fZ6egQVz5UmetDo10jo8s0jDu3fqdRLwgISLGrIc2uP4WDPbxOvUCrXKWxMjjU622N00q0mF2kMG'
);

const StripeCard = () => {
    // const options = {
    //     // passing the client secret obtained from the server
    //     clientSecret:
    //         'pi_3MmbbNIAxi5SfSuo18OR7mnj_secret_GsSJbvkHb3mEbHLvcEuMPKCzs'
    // };

    return (
        <div className={defaultClasses.stripeWrapper}>
            <Elements stripe={stripePromise}>
                <StripeForm />
            </Elements>
        </div>
    );
};

export default StripeCard;
