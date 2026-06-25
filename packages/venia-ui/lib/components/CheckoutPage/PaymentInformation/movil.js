import React, { Fragment, useState, useEffect } from 'react';
import { mergeClasses } from '@magento/venia-ui/lib/classify';
import { shape, string, bool, func } from 'prop-types';
import BillingAddress from '@magento/venia-ui/lib/components/CheckoutPage/BillingAddress';
import { useMovil } from '@magento/peregrine/lib/talons/CheckoutPage/PaymentInformation/useMovil';
import defaultClasses from './movil.css';
import { useIntl } from 'react-intl';
import LoadingIndicator from '../../LoadingIndicator';

/**
 * The Movil component renders all information to handle movil payment.
 *
 * @param {String} props.movil_step1_title title for step 1 for Movil payment.
 * @param {String} props.movil_step1_description description for step 1 for Movil payment.
 * @param {String} props.movil_step2_title title for step 2 for Movil payment.
 * @param {String} props.movil_step2_description description for step 2 for Movil payment.
 * @param {String} props.movil_warning_description description for step 2 for Movil payment.
 * @param {String} props.mailingAddress shop owner post address where you need to send.
 * @param {Boolean} props.shouldSubmit boolean value which represents if a payment nonce request has been submitted
 * @param {Function} props.onPaymentSuccess callback to invoke when the a payment nonce has been generated
 * @param {Function} props.onDropinReady callback to invoke when the braintree dropin component is ready
 * @param {Function} props.onPaymentError callback to invoke when component throws an error
 * @param {Function} props.resetShouldSubmit callback to reset the shouldSubmit flag
 */
const Movil = props => {
    const classes = mergeClasses(defaultClasses, props.classes);

    const { resetShouldSubmit, onPaymentSuccess, onPaymentError } = props;
    const { formatMessage } = useIntl();
    // const addressTemplate = str => (
    //     <span key={str} className={classes.addressLine}>
    //         {str} <br />
    //     </span>
    // );

    const {
        movil_step1_title,
        movil_step1_description,
        movil_step2_title,
        movil_step2_description,
        movil_warning_description,
        //mailingAddress,
        onBillingAddressChangedError,
        onBillingAddressChangedSuccess,
        onUploadBillImage,
        isImageUploaded,
        isLoadingData,
        onPaymentImageSet
    } = useMovil({
        resetShouldSubmit,
        onPaymentSuccess,
        onPaymentError
    });

    const [image, setImage] = useState([]);
    const [isLoading, setLoader] = useState(false);
    const [errorMessage, setErrorMessage] = useState(false);
    const [imageArray, setImageArray] = useState([]);
    const [isUploadDisable, setUploadDisable] = useState(false);

    useEffect(() => {
        if (isImageUploaded && isImageUploaded.cart.selected_payment_method) {
            setUploadDisable(true);
        } else {
            setUploadDisable(false);
        }
    }, [isImageUploaded]);

    useEffect(() => {
        if (isLoadingData) {
            setLoader(true);
        } else {
            setLoader(false);
        }
    }, [isLoadingData]);

    console.log('isImageUploaded-----------------------', isImageUploaded);

    const onLoad = (fileString, f1) => {
        let base64code = '';
        let arrTemp = image;

        base64code = fileString.slice(22);
        //let imageData = 'data:' + f1.type + ';base64,' + base64code;
        let imageData = fileString;
        arrTemp.push(imageData);
        setImage(arrTemp);
    };

    const getbase64 = f1 => {
        const reader = new FileReader();
        reader.readAsDataURL(f1);
        reader.onload = () => {
            onLoad(reader.result, f1);
        };
    };

    const onImageSelect = event => {
        //setImage([]);
        image.length = 0;
        // setImageArray([]);
        setUploadDisable(false);
        Object.entries(image).splice(0, image.length);
        const f1 = event.target.files;
        if (f1.length > 0 && f1.length <= 2) {
            setErrorMessage(false);
            setImageArray(f1);

            Object.entries(event.target.files).map(e => {
                getbase64(e[1]);
            });
        } else {
            setErrorMessage(true);
        }
    };

    const onUploadImage = () => {
        if (image.length > 0 && image.length <= 2) {
            setErrorMessage(false);
            onUploadBillImage(image);
            onPaymentImageSet(image);
        } else {
            setErrorMessage(true);
            setImage([]);
            setImageArray([]);
        }
    };

    // const formatAddress = mailingAddress
    //     ? mailingAddress.split('\n').map(str => addressTemplate(str))
    //     : props.mailingAddress.split('\n').map(str => addressTemplate(str));

    return (
        <div className={classes.root}>
            <b>
                <p className={classes.formatAddress}>
                    {movil_step1_title
                        ? movil_step1_title
                        : props.movil_step1_title}
                </p>
            </b>

            <p className={classes.formatAddress}>
                {movil_step1_description
                    ? movil_step1_description
                    : props.movil_step1_description}
            </p>

            <b>
                <p className={classes.formatAddress}>
                    {movil_step2_title
                        ? movil_step2_title
                        : props.movil_step2_title}
                </p>
            </b>

            <p className={classes.formatAddress}>
                {movil_step2_description
                    ? movil_step2_description
                    : props.movil_step2_description}
            </p>

            <div className="Movil">
                <h3>Image Upload</h3>
                <input
                    multiple={true}
                    type="file"
                    accept="image/png, image/jpeg, image/jpg"
                    id="movilfile"
                    //disabled={image.length === 2}
                    onChange={onImageSelect}
                    className={
                        isLoading
                            ? `${classes.inputDisable}`
                            : `${classes.input}`
                    }
                    disabled={isLoading}
                />
                {isLoading ? (
                    <LoadingIndicator />
                ) : (
                    <button
                        disabled={isUploadDisable}
                        type="submit"
                        onClick={onUploadImage}
                        className={
                            isUploadDisable
                                ? `${classes.disableButton}`
                                : `${classes.button}`
                        }
                    >
                        {isUploadDisable ? 'Files Uploaded' : 'Upload'}
                    </button>
                )}
            </div>

            {errorMessage && (
                <div className={classes.uploadErrors}>
                    <span>
                        {formatMessage({
                            id: 'movil.errorMessage',
                            defaultMessage: 'You can upload maximum 2 images.'
                        })}
                    </span>
                </div>
            )}

            <p className={classes.formatAddress}>
                {movil_warning_description
                    ? movil_warning_description
                    : props.movil_warning_description}
            </p>

            <BillingAddress
                shouldSubmit={props.shouldSubmit}
                onBillingAddressChangedError={onBillingAddressChangedError}
                onBillingAddressChangedSuccess={onBillingAddressChangedSuccess}
            />
        </div>
    );
};

Movil.propTypes = {
    classes: shape({ root: string }),
    movil_step1_title: string,
    movil_step1_description: string,
    movil_step2_title: string,
    movil_step2_description: string,
    movil_warning_description: string,
    mailingAddress: string,
    shouldSubmit: bool.isRequired,
    onPaymentSuccess: func,
    onDropinReady: func,
    onPaymentError: func,
    resetShouldSubmit: func.isRequired
};

Movil.defaultProps = {
    movil_step1_title: '',
    movil_step1_description: '',
    movil_step2_title: '',
    movil_step2_description: '',
    movil_warning_description: '',
    mailingAddress: 'Venia Inc\r\nc/o Payment\r\nPO 122334\r\nAustin Texas'
};

export default Movil;
