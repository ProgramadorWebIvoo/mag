/* eslint-disable react/jsx-no-literals */
import React, { Fragment, useEffect, useRef} from 'react';
import { FormattedMessage } from 'react-intl';
import { bool, func, shape, string } from 'prop-types';
import { Form } from 'informed';
import moment from 'moment';
import {
    displayStates,
    useShippingMethod
} from '@magento/peregrine/lib/talons/CheckoutPage/useShippingMethod';

import { mergeClasses } from '../../../classify';
import Button from '../../Button';
import FormError from '../../FormError';
import LoadingIndicator from '../../LoadingIndicator';
import CompletedView from '../ShippingMethod/completedView';
import ShippingRadios from '../ShippingMethod/shippingRadios';
import UpdateModal from './updateModal';
import defaultClasses from '../ShippingMethod/shippingMethod.css';
import ErrorMessage from '../../ErrorMessage/errorMessage.js';
import shippingMethodOperations from '../ShippingMethod/shippingMethod.gql';

const initializingContents = (
    <LoadingIndicator>
        <FormattedMessage
            id={'deliveryDate.loading'}
            defaultMessage={'Loading delivery dates...'}
        />
    </LoadingIndicator>
);

const ShippingMethod = props => {
    const {
        onSave,
        pageIsUpdating,
        setPageIsUpdating,
        setIsDeliveryDateSelected
    } = props;

    const talonProps = useShippingMethod({
        onSave,
        setPageIsUpdating,
        ...shippingMethodOperations
    });
    console.log('shippingMethodOperations : ', shippingMethodOperations);
    const {
        displayState,
        errors,
        handleCancelUpdate,
        handleSubmitDateTime,
        isLoading,
        isUpdateMode,
        selectedShippingMethod,
        shippingMethods,
        showUpdateMode,
        deliveryTimeData,
        deliveryTimeDataError,
        deliveryInfo,
        handleSubmit
    } = talonProps;

    const classes = mergeClasses(defaultClasses, props.classes);

    let contents;
    const errorRef = useRef(null);
    const timeFromArray =
        deliveryInfo.from !== '' && deliveryInfo.from.split(':');
    const timeToArray = deliveryInfo.to !== '' && deliveryInfo.to.split(':');
    let last = null;
    if (timeToArray.length && timeToArray[0] >= 12) {
        last = timeToArray[0] + ' pm';
    } else if (timeToArray.length) {
        last = timeToArray[0] + +' am';
    }

    useEffect(() => {
        if (
            deliveryInfo.date === '' ||
            deliveryInfo.from === '' ||
            deliveryInfo.to === ''
        ) {
            setIsDeliveryDateSelected(false);
        } else {
            setIsDeliveryDateSelected(true);
        }
    }, [deliveryInfo, setIsDeliveryDateSelected]);

    if (displayState === displayStates.DONE) {
        const updateFormInitialValues = {
            shipping_method: selectedShippingMethod.serializedValue
        };

        contents = (
            <Fragment>
                <div className={classes.done}>
                    <CompletedView
                        selectedShippingMethod={selectedShippingMethod}
                        showUpdateMode={showUpdateMode}
                        title={'completedView.deliveryDate'}
                        defaultMessage={'Delivery Date'}
                        contentShow={false}
                    />
                    {deliveryInfo.date !== '' && (
                        <p>
                            {moment(deliveryInfo.date).format('MMMM DD YYYY')}
                        </p>
                    )}
                    {last && (
                        <div className="title">
                        <FormattedMessage
                        id={'checkoutPage.receiveBefore'}
                        defaultMessage={'Receive before'}
                        />{last}</div>
                    )}
                    {timeFromArray.length && timeToArray.length && (
                        <p>
                            {timeFromArray[0] + ':' + timeFromArray[1]} -{' '}
                            {timeToArray[0] + ':' + timeToArray[1]}{' '}
                        </p>
                    )}
                    {deliveryInfo.date === '' &&
                        deliveryInfo.from === '' &&
                        deliveryInfo.to === '' && (
                            <ErrorMessage ref={errorRef}>
                                <FormattedMessage
                                    id={'deliveryDate.requiredMessage'}
                                    defaultMessage={
                                        'Please Add Delivery Date'
                                    }
                                />
                            </ErrorMessage>
                        )}
                </div>
                <UpdateModal
                    formErrors={Array.from(errors.values())}
                    formInitialValues={updateFormInitialValues}
                    handleCancel={handleCancelUpdate}
                    handleSubmitDateTime={handleSubmitDateTime}
                    isLoading={isLoading}
                    isOpen={isUpdateMode}
                    pageIsUpdating={pageIsUpdating}
                    deliveryTimeData={deliveryTimeData}
                    deliveryTimeDataError={deliveryTimeDataError}
                />
            </Fragment>
        );
    } else {
        // We're either initializing or editing.
        let bodyContents = initializingContents;

        if (displayState === displayStates.EDITING) {
            const lowestCostShippingMethodSerializedValue = shippingMethods.length
                ? shippingMethods[0].serializedValue
                : '';
            const lowestCostShippingMethod = {
                shipping_method: lowestCostShippingMethodSerializedValue
            };

            bodyContents = (
                <Form
                    className={classes.form}
                    initialValues={lowestCostShippingMethod}
                    onSubmit={handleSubmit}
                >
                    <ShippingRadios
                        disabled={pageIsUpdating || isLoading}
                        shippingMethods={shippingMethods}
                    />
                    <div className={classes.formButtons}>
                        <Button
                            priority="normal"
                            type="submit"
                            disabled={pageIsUpdating || isLoading}
                        >
                            <FormattedMessage
                                id={'deliveryDate.continueToNextStep'}
                                defaultMessage={
                                    'Continue to Payment Information'
                                }
                            />
                        </Button>
                    </div>
                </Form>
            );
        }

        contents = (
            <div className={classes.root}>
                <h3 className={classes.editingHeading}>
                    <FormattedMessage
                        id={'deliveryDate.heading'}
                        defaultMessage={'Delivery Date'}
                    />
                </h3>
                <FormError errors={Array.from(errors.values())} />
                {bodyContents}
            </div>
        );
    }
    console.log('shipping method ++ : ', deliveryTimeData);
    console.log('shipping method error ++ : ', deliveryTimeDataError);

    return <Fragment>{contents}</Fragment>;
};

ShippingMethod.propTypes = {
    classes: shape({
        done: string,
        editingHeading: string,
        form: string,
        formButtons: string,
        root: string
    }),
    onSave: func.isRequired,
    pageIsUpdating: bool,
    setPageIsUpdating: func.isRequired
};

export default ShippingMethod;
