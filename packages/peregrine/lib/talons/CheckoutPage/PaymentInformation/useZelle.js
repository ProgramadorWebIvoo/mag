import { useCallback, useEffect , useState} from 'react';
import { useQuery, useMutation } from '@apollo/client';
import mergeOperations from '@magento/peregrine/lib/util/shallowMerge';
import { useCartContext } from '@magento/peregrine/lib/context/cart';
import DEFAULT_OPERATIONS from './zelle.gql';

/**
 * Talon to handle Zelle payment.
 *
 * @param {Boolean} props.shouldSubmit boolean value which represents if a payment nonce request has been submitted
 * @param {Function} props.onPaymentSuccess callback to invoke when the a payment nonce has been generated
 * @param {Function} props.onPaymentError callback to invoke when component throws an error
 * @param {Function} props.resetShouldSubmit callback to reset the shouldSubmit flag
 * @param {DocumentNode} props.operations.getZelleConfigQuery query to fetch config from backend
 * @param {DocumentNode} props.operations.setPaymentMethodOnCartMutation mutation to set Zelle as payment
 *
 * @returns {
 *  payableTo: String,
 *  mailingAddress: String,
 *  onBillingAddressChangedError: Function,
 *  onBillingAddressChangedSuccess: Function,
 *  onUploadBillImage: Function
 * }
 */

export const useZelle = props => {
    const operations = mergeOperations(DEFAULT_OPERATIONS, props.operations);
    const [newImage,setNewImage] = useState([]);

    const { getZelleConfigQuery, setPaymentMethodOnCartMutation } = operations;

    const [{ cartId }] = useCartContext();
    const { data } = useQuery(getZelleConfigQuery);

    const { resetShouldSubmit, onPaymentSuccess, onPaymentError } = props;
    const [
        updatePaymentMethod,
        {
            error: paymentMethodMutationError,
            called: paymentMethodMutationCalled,
            loading: paymentMethodMutationLoading
        }
    ] = useMutation(setPaymentMethodOnCartMutation);

    const [
        setUploadImage,
        {
            error: uploadImageMethodMutationError,
            called: uploadImageMethodMutationCalled,
            loading: uploadImageMethodMutationLoading,
            data: uploadImageMethodMutationData
        }
    ] = useMutation(setPaymentMethodOnCartMutation);

    const isImageUploaded = uploadImageMethodMutationData
        ? uploadImageMethodMutationData.setPaymentMethodOnCart
        : null;

    const isLoadingData = !uploadImageMethodMutationData && uploadImageMethodMutationLoading;
    /**
     * This function will be called if can not set address.
     */
    const onBillingAddressChangedError = useCallback(() => {
        resetShouldSubmit();
    }, [resetShouldSubmit]);

    /**
     * This function will be called if address was successfully set.
     */

    const onPaymentImageSet = (image) => {
        const  newImage = image;
        setNewImage(newImage);
    
    }
    const onBillingAddressChangedSuccess = useCallback(() => {
        updatePaymentMethod({
            variables: { 
                cart_id: cartId,
                payment_methodCode: 'zelle',
                image1: newImage 
            }
        });
    }, [updatePaymentMethod, cartId, newImage]);

    const onUploadBillImage = useCallback(
        image => {
            setUploadImage({
                variables: {
                    cart_id: cartId,
                    payment_methodCode: 'zelle',
                    image1: image
                }
            });
        },
        [setUploadImage, cartId]
    );

    useEffect(() => {
        const paymentMethodMutationCompleted =
            paymentMethodMutationCalled && !paymentMethodMutationLoading;

        if (paymentMethodMutationCompleted && !paymentMethodMutationError) {
            onPaymentSuccess();
        }

        if (paymentMethodMutationCompleted && paymentMethodMutationError) {
            onPaymentError();
        }
    }, [
        paymentMethodMutationError,
        paymentMethodMutationLoading,
        paymentMethodMutationCalled,
        uploadImageMethodMutationData,
        uploadImageMethodMutationLoading,
        onPaymentSuccess,
        onPaymentError,
        resetShouldSubmit
    ]);

    return {
        setPaymentMethodOnCartMutation,
        zelle_step1_title:
            data && data.storeConfig && data.storeConfig.zelle_step1_title,
        zelle_step1_description:
            data &&
            data.storeConfig &&
            data.storeConfig.zelle_step1_description,
        zelle_step2_title:
            data && data.storeConfig && data.storeConfig.zelle_step2_title,
        zelle_step2_description:
            data &&
            data.storeConfig &&
            data.storeConfig.zelle_step2_description,
        isImageUploaded,
        isLoadingData,
        onBillingAddressChangedError,
        onBillingAddressChangedSuccess,
        onUploadBillImage,
        onPaymentImageSet
    };
};
