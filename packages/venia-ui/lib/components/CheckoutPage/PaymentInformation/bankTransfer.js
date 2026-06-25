import React, { Fragment, useState, useEffect } from 'react';
import { mergeClasses } from '@magento/venia-ui/lib/classify';
import { shape, string, bool, func } from 'prop-types';
import BillingAddress from '@magento/venia-ui/lib/components/CheckoutPage/BillingAddress';
import { useBankTransfer } from '@magento/peregrine/lib/talons/CheckoutPage/PaymentInformation/useBankTransfer';
import defaultClasses from './bankTransfer.css';
import { FormattedMessage } from 'react-intl';
import { useIntl } from 'react-intl';
import LoadingIndicator from '../../LoadingIndicator';

/**
 * The BankTransfer component renders all information to handle bankTransfer payment.
 *
 * @param {String} props.hs_bank_transfer_step1_title title for step 1 for BankTransfer payment.
 * @param {String} props.hs_bank_transfer_step1_description description for step 1 for BankTransfer payment.
 * @param {String} props.hs_bank_transfer_step2_title title for step 2 for BankTransfer payment.
 * @param {String} props.hs_bank_transfer_step2_description description for step 2 for BankTransfer payment.
 * @param {String} props.hs_bank_transfer_warning_description warning message for BankTransfer payment.
 * @param {String} props.mailingAddress shop owner post address where you need to send.
 * @param {Boolean} props.shouldSubmit boolean value which represents if a payment nonce request has been submitted
 * @param {Function} props.onPaymentSuccess callback to invoke when the a payment nonce has been generated
 * @param {Function} props.onDropinReady callback to invoke when the braintree dropin component is ready
 * @param {Function} props.onPaymentError callback to invoke when component throws an error
 * @param {Function} props.resetShouldSubmit callback to reset the shouldSubmit flag
 */
const BankTransfer = props => {
    const classes = mergeClasses(defaultClasses, props.classes);

    const { resetShouldSubmit, onPaymentSuccess, onPaymentError } = props;
    const { formatMessage } = useIntl();
    // const addressTemplate = str => (
    //     <span key={str} className={classes.addressLine}>
    //         {str} <br />
    //     </span>
    // );

    const {
        hs_bank_transfer_step1_title,
        hs_bank_transfer_step1_description,
        hs_bank_transfer_step2_title,
        hs_bank_transfer_step2_description,
        hs_bank_transfer_warning_description,
        //mailingAddress,
        onBillingAddressChangedError,
        onBillingAddressChangedSuccess,
        onUploadBillImage,
        isImageUploaded,
        isLoadingData,
        onPaymentImageSet
    } = useBankTransfer({
        resetShouldSubmit,
        onPaymentSuccess,
        onPaymentError
    });

    const [image, setImage] = useState([]);
    const [isLoading, setLoader] = useState(false);
    const [docId, setDocId] = useState('');
    const [imageErrorMessage, setImageErrorMessage] = useState(false);
    const [docErrorMessage, setDocErrorMessage] = useState(false);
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

    console.log('isImageUploaded--------------------', isImageUploaded);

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
            setImageErrorMessage(false);
            setImageArray(f1);

            Object.entries(event.target.files).map(e => {
                getbase64(e[1]);
            });
        } else {
            setImageErrorMessage(true);
        }
    };

    const onUploadImage = () => {
        if (docId !== '') {
            if (image.length > 0 && image.length <= 2) {
                setImageErrorMessage(false);
                onUploadBillImage(image, docId);
                onPaymentImageSet(image, docId);
            } else {
                setImageErrorMessage(true);
                setImage([]);
                setImageArray([]);
            }
        } else {
            setDocErrorMessage(true);
        }
    };

    // const formatAddress = mailingAddress
    //     ? mailingAddress.split('\n').map(str => addressTemplate(str))
    //     : props.mailingAddress.split('\n').map(str => addressTemplate(str));

    return (
        <div className={classes.root}>
            <b>
                <p className={classes.formatAddress}>
                    {hs_bank_transfer_step1_title
                        ? hs_bank_transfer_step1_title
                        : props.hs_bank_transfer_step1_title}
                </p>
            </b>

            <p className={classes.formatAddress}>
                {hs_bank_transfer_step1_description
                    ? hs_bank_transfer_step1_description
                    : props.hs_bank_transfer_step1_description}
            </p>

            <b>
                <p className={classes.formatAddress}>
                    {hs_bank_transfer_step2_title
                        ? hs_bank_transfer_step2_title
                        : props.hs_bank_transfer_step2_title}
                </p>
            </b>

            <p className={classes.formatAddress}>
                {hs_bank_transfer_step2_description
                    ? hs_bank_transfer_step2_description
                    : props.hs_bank_transfer_step2_description}
            </p>
            <div className="BankTransfer">
                <h3>Image Upload</h3>
                <input
                    multiple={true}
                    type="file"
                    accept="image/png, image/jpeg, image/jpg"
                    id="bankTransferfile"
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

            {imageErrorMessage && (
                <div className={classes.uploadErrors}>
                    <span>
                        {formatMessage({
                            id: 'bankTransfer.errorMessage',
                            defaultMessage: 'You can upload maximum 2 images.'
                        })}
                    </span>
                </div>
            )}

            <p className={classes.formatAddress}>
                {hs_bank_transfer_warning_description
                    ? hs_bank_transfer_warning_description
                    : props.hs_bank_transfer_warning_description}
            </p>

            <FormattedMessage
                id={'hs_bank_transfer.message'}
                defaultMessage={
                    'Agrega el Nro.de documento de identidad del propietario de la cuenta bancaria'
                }
            />
            <div className={classes.docId}>
                <input
                    className={classes.formatAddress}
                    type="text"
                    onChange={value => {
                        if (value.target.value) {
                            setDocId(value.target.value);
                            setDocErrorMessage(false);
                        } else {
                            setDocErrorMessage(true);
                        }
                    }}
                />
            </div>
            {docErrorMessage && (
                <div className={classes.uploadErrors}>
                    <span>
                        {formatMessage({
                            id: 'bankTransfer.errorMessage',
                            defaultMessage:
                                'Please enter Document Id for the image.'
                        })}
                    </span>
                </div>
            )}
            <BillingAddress
                shouldSubmit={props.shouldSubmit}
                onBillingAddressChangedError={onBillingAddressChangedError}
                onBillingAddressChangedSuccess={onBillingAddressChangedSuccess}
            />
        </div>
    );
};

BankTransfer.propTypes = {
    classes: shape({ root: string }),
    hs_bank_transfer_step1_title: string,
    hs_bank_transfer_step1_description: string,
    hs_bank_transfer_step2_title: string,
    hs_bank_transfer_step2_description: string,
    hs_bank_transfer_warning_description: string,
    mailingAddress: string,
    shouldSubmit: bool.isRequired,
    onPaymentSuccess: func,
    onDropinReady: func,
    onPaymentError: func,
    resetShouldSubmit: func.isRequired
};

BankTransfer.defaultProps = {
    hs_bank_transfer_step1_title: '',
    hs_bank_transfer_step1_description: '',
    hs_bank_transfer_step2_title: '',
    hs_bank_transfer_step2_description: '',
    hs_bank_transfer_warning_description: '',
    mailingAddress: 'Venia Inc\r\nc/o Payment\r\nPO 122334\r\nAustin Texas'
};

export default BankTransfer;
