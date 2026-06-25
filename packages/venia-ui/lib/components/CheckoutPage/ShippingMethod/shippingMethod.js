/* eslint-disable jsx-a11y/iframe-has-title */
/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { Fragment, useEffect } from 'react';
import { FormattedMessage } from 'react-intl';
import { bool, func, shape, string } from 'prop-types';
import { Form } from 'informed';
import { useTheme } from '../../App/theme';

import {
    displayStates,
    useShippingMethod
} from '@magento/peregrine/lib/talons/CheckoutPage/useShippingMethod';

import { mergeClasses } from '../../../classify';
import Button from '../../Button';
import FormError from '../../FormError';
import LoadingIndicator from '../../LoadingIndicator';
import CompletedView from './completedView';
import ShippingRadios from './shippingRadios';
import UpdateModal from './updateModal';
import defaultClasses from './shippingMethod.css';
import Dialog from '../../Dialog/pickupdialog.js';

import shippingMethodOperations from './shippingMethod.gql';

const initializingContents = (
    <LoadingIndicator>
        <FormattedMessage
            id={'shippingMethod.loading'}
            defaultMessage={'Loading shipping methods...'}
        />
    </LoadingIndicator>
);

const ShippingMethod = props => {
    const {
        onSave,
        pageIsUpdating,
        setPageIsUpdating,
        data,
        cartError,
        setIsShippingMethodSelected
    } = props;

    const talonProps = useShippingMethod({
        onSave,
        setPageIsUpdating,
        data,
        ...shippingMethodOperations
    });

    const {
        displayState,
        errors,
        handleCancelUpdate,
        handleSubmit,
        isLoading,
        isUpdateMode,
        selectedShippingMethod,
        shippingMethods,
        showUpdateMode,
        deliveryTimeData,
        deliveryTimeDataError,
        mapModal,
        setMapModal,
        selectPickup,
        setSelectPickup,
        submitPickupPoint,
        selectPickupLocation,
        data: shippingInfoData
    } = talonProps;

    console.log('shippingInfoData', shippingInfoData);

    console.log('selectPickup', selectPickup);

    useEffect(() => {
        if (selectedShippingMethod === null) {
            setIsShippingMethodSelected(false);
        } else {
            setIsShippingMethodSelected(true);
        }
    }, [setIsShippingMethodSelected, selectedShippingMethod]);

    useEffect(() => {
        if (
            data &&
            Array.isArray(data) &&
            data.length &&
            mapModal &&
            selectPickup === undefined
        ) {
            setSelectPickup(data[0]);
        }
    }, [data, mapModal]);

    useEffect(() => {
        if (selectPickup) {
            const latitude = selectPickup.latitude.toString();
            const longitude = selectPickup.longitude.toString();
            const iframeData = document.getElementById('mapId');
            iframeData.src = `https://maps.google.com/maps?q=${latitude},${longitude}&hl=es&output=embed`;
            console.log('latitude-longitude', latitude, longitude);
        }
    }, [selectPickup]);

    const classes = mergeClasses(defaultClasses, props.classes);
    const { isDark } = useTheme();

    let contents;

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
                    />
                    {selectPickupLocation && (
                        <>
                            <p>{selectPickupLocation.city || ''}</p>
                            <p>{selectPickupLocation.street || ''}</p>
                        </>
                    )}
                </div>
                <UpdateModal
                    formErrors={Array.from(errors.values())}
                    formInitialValues={updateFormInitialValues}
                    handleCancel={handleCancelUpdate}
                    handleSubmit={handleSubmit}
                    isLoading={isLoading}
                    isOpen={isUpdateMode}
                    pageIsUpdating={pageIsUpdating}
                    shippingMethods={shippingMethods}
                />
                <Dialog
                    isOpen={mapModal}
                    onCancel={() => setMapModal(false)}
                    onConfirm={submitPickupPoint}
                >
                    <div className={classes.aaaa}></div>
                    <div className={classes.mapContent}>
                        {cartError && (
                            <FormError
                                classes={{ root: classes.errorContainer }}
                                errors={
                                    cartError && cartError.length
                                        ? cartError[0].message
                                        : ''
                                }
                            />
                        )}

                        {selectPickup && (
                            <iframe id="mapId" height="300px" width="100%" />
                        )}
                        <div className={isDark ? classes.mapWrapper_dark : classes.mapWrapper}>
                            {data &&
                                data.map((d, index) => (
                                    <div
                                        className={classes.mapDetails}
                                        key={index}
                                        onClick={() => setSelectPickup(d)}
                                        style={isDark ? {
                                            backgroundColor:
                                                selectPickup &&
                                                    selectPickup.latitude ===
                                                    d.latitude &&
                                                    selectPickup.longitude ===
                                                    d.longitude
                                                    ? 'rgb(0, 41, 23)'
                                                    : '#393939',
                                            color:
                                                selectPickup &&
                                                    selectPickup.latitude ===
                                                    d.latitude &&
                                                    selectPickup.longitude ===
                                                    d.longitude
                                                    ? ' #00A86B'
                                                    : '#FFF',
                                        } : {
                                            backgroundColor:
                                                selectPickup &&
                                                    selectPickup.latitude ===
                                                    d.latitude &&
                                                    selectPickup.longitude ===
                                                    d.longitude
                                                    ? 'rgba(0, 168, 107, 0.06)'
                                                    : '#F7F7F7',
                                            color:
                                                selectPickup &&
                                                    selectPickup.latitude ===
                                                    d.latitude &&
                                                    selectPickup.longitude ===
                                                    d.longitude
                                                    ? ' #00A86B'
                                                    : '#242B2D',
                                        }}
                                    >
                                        {d && d.pickup_location_code && d.city && (
                                            <h6>
                                                {d.pickup_location_code +
                                                    ' ' +
                                                    d.city}
                                            </h6>
                                        )}
                                        {d && d.street && <p>{d.street}</p>}
                                    </div>
                                ))}
                        </div>
                    </div>
                </Dialog>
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
                                id={'shippingMethod.continueToNextStep'}
                                defaultMessage={
                                    'Continue to Payment Information'
                                }
                            />
                        </Button>
                    </div>
                </Form>
            );
        }
        console.log('shipping method : ', deliveryTimeData);
        console.log('shipping method error : ', deliveryTimeDataError);
        contents = (
            <div className={classes.root}>
                <h3 className={classes.editingHeading}>
                    <FormattedMessage
                        id={'shippingMethod.heading'}
                        defaultMessage={'Shipping Method'}
                    />
                </h3>
                <FormError errors={Array.from(errors.values())} />
                {bodyContents}
            </div>
        );
    }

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
