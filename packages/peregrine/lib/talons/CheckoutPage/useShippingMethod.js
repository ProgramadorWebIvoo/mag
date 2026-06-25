import { useCallback, useEffect, useMemo, useState } from 'react';
import { useMutation, useQuery } from '@apollo/client';

import { useCartContext } from '@magento/peregrine/lib/context/cart';
import { useUserContext } from '@magento/peregrine/lib/context/user';

export const displayStates = {
    DONE: 'done',
    EDITING: 'editing',
    INITIALIZING: 'initializing'
};

const serializeShippingMethod = method => {
    const { carrier_code, method_code } = method;

    return `${carrier_code}|${method_code}`;
};

const deserializeShippingMethod = serializedValue => {
    return serializedValue.split('|');
};

// Sorts available shipping methods by price.
const byPrice = (a, b) => a.amount.value - b.amount.value;

// Adds a serialized property to shipping method objects
// so they can be selected in the radio group.
const addSerializedProperty = shippingMethod => {
    if (!shippingMethod) return shippingMethod;

    const serializedValue = serializeShippingMethod(shippingMethod);

    return {
        ...shippingMethod,
        serializedValue
    };
};

const DEFAULT_SELECTED_SHIPPING_METHOD = null;
const DEFAULT_AVAILABLE_SHIPPING_METHODS = [];

export const useShippingMethod = props => {
    const {
        onSave,
        mutations: {
            setShippingMethod,
            setDeliveryTimeMutation,
            setPickupddressesOnCart,
            setPickupShippingMethod
        },
        queries: {
            getSelectedAndAvailableShippingMethods,
            getDeliveryInformationQuery
        },
        setPageIsUpdating,
        data: pickupLocationData
    } = props;

    const [{ cartId }] = useCartContext();
    const [{ currentUser, isSignedIn }] = useUserContext();

    console.log('currentUser', currentUser);

    const [deliveryInfo, setDeliveryInfo] = useState({
        date: '',
        from: '',
        to: ''
    });
    const [mapModal, setMapModal] = useState(false);
    const [selectPickup, setSelectPickup] = useState(undefined);

    const [
        setship,
        { loading: aLoading, error: aError, data: aData }
    ] = useMutation(setPickupddressesOnCart, { fetchPolicy: 'no-cache' });

    const [
        setPickup,
        { loading: pickupLoading, error: pickupError, data: pickupData }
    ] = useMutation(setPickupShippingMethod, { fetchPolicy: 'no-cache' });

    /*
     *  Apollo Hooks.
     */
    const [
        setShippingMethodCall,
        { error: setShippingMethodError, loading: isSettingShippingMethod }
    ] = useMutation(setShippingMethod);

    const [
        setDeliveryTime,
        { error: setDeliveryTimeError, loading: isSetDeliveryTime }
    ] = useMutation(setDeliveryTimeMutation);

    const { data, loading: isLoadingShippingMethods } = useQuery(
        getSelectedAndAvailableShippingMethods,
        {
            fetchPolicy: 'cache-and-network',
            nextFetchPolicy: 'cache-first',
            skip: !cartId,
            variables: { cartId }
        }
    );

    const {
        data: deliveryDateInformationData,
        loading: deliveryDateInformationLoading,
        error: deliveryDateInformationError
    } = useQuery(getDeliveryInformationQuery, {
        fetchPolicy: 'no-cache'
    });

    let deliveryTimeDataError = '';
    //const deliveryTimeData = deliveryDateInformationData ? deliveryDateInformationData.deliveryTime : [];
    const deliveryTimeData = deliveryDateInformationData
        ? deliveryDateInformationData.deliveryTime
        : [];

    if (deliveryTimeData.length <= 0) {
        deliveryTimeDataError = deliveryDateInformationError
            ? deliveryDateInformationError
            : '';
    }

    useEffect(() => {
        if (aData) {
            //  console.log('setPickupShippingMethod')
            // console.log( JSON.stringify( aData ) )
            if (aData.setShippingAddressesOnCart) {
                setPickup({
                    variables: {
                        cart_id: cartId
                    }
                });
                setMapModal(false);
            }
        }
    }, [aData, setPickup, cartId]);

    const [selectPickupLocation, setSelectPickupLocation] = useState(undefined);

    useEffect(() => {
        if (pickupData) {
            if (pickupData.setShippingMethodsOnCart) {
                const filterData =
                    pickupLocationData &&
                    pickupLocationData.length &&
                    pickupLocationData.filter(
                        data =>
                            data.pickup_location_code ==
                            selectPickup.pickup_location_code
                    );
                if (filterData && filterData.length) {
                    setSelectPickupLocation(filterData[0]);
                }
            }
        }
    }, [pickupData, pickupLocationData, selectPickup]);

    /*
     *  State / Derived state.
     */
    const [isUpdateMode, setIsUpdateMode] = useState(false);

    const hasData =
        data &&
        data.cart.shipping_addresses.length &&
        data.cart.shipping_addresses[0].selected_shipping_method;

    const derivedPrimaryShippingAddress =
        data &&
        data.cart.shipping_addresses &&
        data.cart.shipping_addresses.length
            ? data.cart.shipping_addresses[0]
            : null;

    const derivedSelectedShippingMethod = derivedPrimaryShippingAddress
        ? addSerializedProperty(
              derivedPrimaryShippingAddress.selected_shipping_method
          )
        : DEFAULT_SELECTED_SHIPPING_METHOD;

    const derivedShippingMethods = useMemo(() => {
        if (!derivedPrimaryShippingAddress)
            return DEFAULT_AVAILABLE_SHIPPING_METHODS;

        // Shape the list of available shipping methods.
        // Sort them by price and add a serialized property to each.
        const rawShippingMethods =
            derivedPrimaryShippingAddress.available_shipping_methods;
        const shippingMethodsByPrice = [...rawShippingMethods].sort(byPrice);
        const result = shippingMethodsByPrice.map(addSerializedProperty);

        return result;
    }, [derivedPrimaryShippingAddress]);

    // Determine the component's display state.
    const isBackgroundAutoSelecting =
        isSignedIn &&
        !derivedSelectedShippingMethod &&
        Boolean(derivedShippingMethods.length);
    const displayState = derivedSelectedShippingMethod
        ? displayStates.DONE
        : isLoadingShippingMethods ||
          (isSettingShippingMethod && isBackgroundAutoSelecting)
        ? displayStates.INITIALIZING
        : displayStates.EDITING;

    /*
     *  Callbacks.
     */

    const handleSubmit = useCallback(
        async value => {
            console.log('value', value);
            const [carrierCode, methodCode] = deserializeShippingMethod(
                value.shipping_method
            );

            try {
                await setShippingMethodCall({
                    variables: {
                        cartId,
                        shippingMethod: {
                            carrier_code: carrierCode,
                            method_code: methodCode
                        }
                    }
                });
            } catch {
                return;
            }

            if (
                value.shipping_method.split('|')[0] === 'instore' &&
                value.shipping_method.split('|')[1] === 'pickup'
            ) {
                setMapModal(true);
            }

            setIsUpdateMode(false);
        },
        [cartId, setIsUpdateMode, setShippingMethodCall]
    );

    const handleSubmitDateTime = useCallback(
        async (date, from, to) => {
            console.log('date :', date);
            console.log('from :', from);
            console.log('to :', to);

            // const [carrierCode, methodCode] = deserializeShippingMethod(
            //     value.shipping_method
            // );

            try {
                await setDeliveryTime({
                    variables: {
                        date,
                        from,
                        to
                    }
                });
                setDeliveryInfo({ date, from, to });
            } catch {
                return;
            }

            setIsUpdateMode(false);
        },
        [setDeliveryTime]
    );

    const handleCancelUpdate = useCallback(() => {
        setIsUpdateMode(false);
    }, []);

    const showUpdateMode = useCallback(() => {
        setIsUpdateMode(true);
    }, []);

    const submitPickupPoint = useCallback(() => {
        console.log('selectedPickup', selectPickup);
        if (selectPickup.country_id == 'VE') {
            setship({
                variables: {
                    cID: cartId,
                    pickup_location_code: selectPickup.pickup_location_code,
                    // fName: customerData.customer.firstName,
                    // lName: customerData.customer.lastName,
                    fName: currentUser ? currentUser.firstname : '',
                    lName: currentUser ? currentUser.lastname : '',
                    telephone:
                        currentUser && currentUser.phone
                            ? currentUser.phone
                            : '',
                    street: [selectPickup.street],
                    city: selectPickup.city,
                    postcode: selectPickup.postcode,
                    country: selectPickup.country_id
                }
            });
        } else {
            setship({
                variables: {
                    cID: cartId,
                    pickup_location_code: selectPickup.pickup_location_code,
                    // fName: customerData.customer.firstName,
                    // lName: customerData.customer.lastName,
                    fName: currentUser ? currentUser.firstname : '',
                    lName: currentUser ? currentUser.lastname : '',
                    telephone:
                        currentUser && currentUser.phone
                            ? currentUser.phone
                            : '',
                    street: [selectPickup.street],
                    city: selectPickup.city,
                    postcode: selectPickup.postcode,
                    region_id: selectPickup.region_id,
                    country: selectPickup.country_id
                }
            });
        }
    }, [selectPickup, setship, cartId, currentUser]);
    /*
     *  Effects.
     */

    // When we have data we should tell the checkout page
    // so that it can set the step correctly.
    useEffect(() => {
        if (hasData) {
            onSave();
        }
    }, [hasData, onSave]);

    useEffect(() => {
        setPageIsUpdating(isSettingShippingMethod);
    }, [isLoadingShippingMethods, isSettingShippingMethod, setPageIsUpdating]);

    // If an authenticated user does not have a preferred shipping method,
    // auto-select the least expensive one for them.
    useEffect(() => {
        if (!data) return;
        if (!cartId) return;
        if (!isSignedIn) return;

        if (!derivedSelectedShippingMethod) {
            // The shipping methods are sorted by price.
            const leastExpensiveShippingMethod = derivedShippingMethods[0];

            if (leastExpensiveShippingMethod) {
                const {
                    carrier_code,
                    method_code
                } = leastExpensiveShippingMethod;

                setShippingMethodCall({
                    variables: {
                        cartId,
                        shippingMethod: {
                            carrier_code,
                            method_code
                        }
                    }
                });
            }
        }
    }, [
        cartId,
        data,
        derivedSelectedShippingMethod,
        derivedShippingMethods,
        isSignedIn,
        setShippingMethodCall
    ]);

    const errors = useMemo(
        () =>
            new Map([
                ['setShippingMethod', setShippingMethodError],
                ['setDeliveryTimeMutation', setDeliveryTimeError]
            ]),
        [setShippingMethodError]
    );

    return {
        displayState,
        errors,
        handleCancelUpdate,
        handleSubmit,
        handleSubmitDateTime,
        isLoading: isLoadingShippingMethods || isSettingShippingMethod,
        isUpdateMode,
        selectedShippingMethod: derivedSelectedShippingMethod,
        shippingMethods: derivedShippingMethods,
        showUpdateMode,
        deliveryTimeData,
        deliveryTimeDataError,
        deliveryInfo,
        mapModal,
        setMapModal,
        selectPickup,
        setSelectPickup,
        submitPickupPoint,
        selectPickupLocation,
        data
    };
};
