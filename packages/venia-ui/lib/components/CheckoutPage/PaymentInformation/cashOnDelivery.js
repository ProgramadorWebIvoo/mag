import React from 'react';
import { mergeClasses } from '@magento/venia-ui/lib/classify';
import { shape, string, bool, func } from 'prop-types';
import BillingAddress from '@magento/venia-ui/lib/components/CheckoutPage/BillingAddress';

import { useCashOnDelivery } from '@magento/peregrine/lib/talons/CheckoutPage/PaymentInformation/useCashOnDelivery';
import defaultClasses from './cashOnDelivery.css';
import { FormattedMessage } from 'react-intl';

/**
 * The CashOnDelivery component renders all information to handle cash on delivery payment.
 *
 * @param {String} props.payableTo shop owner name where you need to send.
 * @param {String} props.mailingAddress shop owner post address where you need to send.
 * @param {Boolean} props.shouldSubmit boolean value which represents if a payment nonce request has been submitted
 * @param {Function} props.onPaymentSuccess callback to invoke when the a payment nonce has been generated
 * @param {Function} props.onDropinReady callback to invoke when the braintree dropin component is ready
 * @param {Function} props.onPaymentError callback to invoke when component throws an error
 * @param {Function} props.resetShouldSubmit callback to reset the shouldSubmit flag
 */
const CashOnDelivery = props => {
    const classes = mergeClasses(defaultClasses, props.classes);

    const { resetShouldSubmit, onPaymentSuccess, onPaymentError } = props;
    // const addressTemplate = str => (
    //     <span key={str} className={classes.addressLine}>
    //         {str} <br />
    //     </span>
    // );

    const {
        payableTo,
        mailingAddress,
        onBillingAddressChangedError,
        onBillingAddressChangedSuccess
    } = useCashOnDelivery({
        resetShouldSubmit,
        onPaymentSuccess,
        onPaymentError
    });

    // const formatAddress = mailingAddress
    //     ? mailingAddress.split('\n').map(str => addressTemplate(str))
    //     : props.mailingAddress.split('\n').map(str => addressTemplate(str));

    return (
        <div className={classes.root}>
            <p className={classes.note}>
                <FormattedMessage
                    id={'cashOnDelivery.note'}
                    defaultMessage={'Note: Cash on Delivery test message.'}
                />
            </p>
            <BillingAddress
                shouldSubmit={props.shouldSubmit}
                onBillingAddressChangedError={onBillingAddressChangedError}
                onBillingAddressChangedSuccess={onBillingAddressChangedSuccess}
            />
        </div>
    );
};

CashOnDelivery.propTypes = {
    classes: shape({ root: string }),
    payableTo: string,
    mailingAddress: string,
    shouldSubmit: bool.isRequired,
    onPaymentSuccess: func,
    onDropinReady: func,
    onPaymentError: func,
    resetShouldSubmit: func.isRequired
};

CashOnDelivery.defaultProps = {
    payableTo: 'Venia Inc',
    mailingAddress: 'Venia Inc\r\nc/o Payment\r\nPO 122334\r\nAustin Texas'
};

export default CashOnDelivery;
