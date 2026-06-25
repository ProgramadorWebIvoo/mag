import { useCallback, useMemo, useState } from 'react';
import { useMutation, useQuery } from '@apollo/client';
import { useUserContext } from '../../context/user';

export const useAccountInformationPage = props => {
    const {
        mutations: {
            setCustomerInformationMutation,
            setCustomerPersonalInformationMutation,
            changeCustomerPasswordMutation,
            deleteCustomerAccountMutation
        },
        queries: { getCustomerInformationQuery }
    } = props;

    const [{ isSignedIn }] = useUserContext();
    const [shouldShowNewPassword, setShouldShowNewPassword] = useState(false);

    const [isUpdateMode, setIsUpdateMode] = useState(false);
    const [isContinueClicked, setIsContinueClicked] = useState(false);
    const [isConfirmClicked, setIsConfirmClicked] = useState(false);
    const [isContinueSignIn, setIsContinueSignIn] = useState(false);

    // Use local state to determine whether to display errors or not.
    // Could be replaced by a "reset mutation" function from apollo client.
    // https://github.com/apollographql/apollo-feature-requests/issues/170
    const [displayError, setDisplayError] = useState(false);

    const { data: accountInformationData, error: loadDataError } = useQuery(
        getCustomerInformationQuery,
        {
            skip: !isSignedIn,
            fetchPolicy: 'cache-and-network',
            nextFetchPolicy: 'cache-first'
        }
    );

    console.log('accountInformationData', accountInformationData);

    const [
        setCustomerInformation,
        {
            error: customerInformationUpdateError,
            loading: isUpdatingCustomerInformation
        }
    ] = useMutation(setCustomerInformationMutation);

    const [
        setCustomerPersonalInformation,
        {
            error: customerPersonalInformationUpdateError,
            loading: isUpdatingCustomerPersonalInformation
        }
    ] = useMutation(setCustomerPersonalInformationMutation);

    const [
        changeCustomerPassword,
        {
            error: customerPasswordChangeError,
            loading: isChangingCustomerPassword
        }
    ] = useMutation(changeCustomerPasswordMutation);

    const [
        deleteCustomer,
        {
            data: deleteCustomerData,
            error: deleteCustomerError,
            loading: isDeleteCustomer
        }
    ] = useMutation(deleteCustomerAccountMutation);

    
console.log("deleteCustomerData :", deleteCustomerData);

    const initialValues = useMemo(() => {
        if (accountInformationData) {
            return { customer: accountInformationData.customer };
        }
    }, [accountInformationData]);

    const handleChangePassword = useCallback(() => {
        setShouldShowNewPassword(true);
    }, [setShouldShowNewPassword]);

    const handleCancel = useCallback(() => {
        setIsUpdateMode(false);
        setShouldShowNewPassword(false);
    }, [setIsUpdateMode]);

    const showUpdateMode = useCallback(() => {
        setIsUpdateMode(true);

        // If there were errors from removing/updating info, hide them
        // when we open the modal.
        setDisplayError(false);
    }, [setIsUpdateMode]);

    const deleteAccount = useCallback(
        async() => {
            console.log("called callback");
            await deleteCustomer();
            setIsConfirmClicked(false);
            setIsContinueClicked(true);
           
        },[deleteCustomerAccountMutation]
        
    );
    console.log("isContinueClicked :", isContinueClicked);
    console.log("deleteCustomerData : ",deleteCustomer.data);
   

    const handleSubmit = useCallback(
        async ({
            email,
            firstname,
            lastname,
            password,
            newPassword,
            phone,
            phone_pincode,
            citizen_id
        }) => {
            try {
                email = email.trim();
                firstname = firstname.trim();
                lastname = lastname.trim();
                password = password.trim();
                phone_pincode = phone_pincode.trim();
                phone = phone.trim();
                citizen_id = citizen_id.trim();
                newPassword = newPassword ? newPassword.trim() : newPassword;

                if (
                    initialValues.customer.email !== email ||
                    initialValues.customer.firstname !== firstname ||
                    initialValues.customer.lastname !== lastname ||
                    initialValues.customer.citizen_id !== citizen_id ||
                    initialValues.customer.phone_pincode !== phone_pincode ||
                    initialValues.customer.phone !== phone
                ) {
                    await setCustomerInformation({
                        variables: {
                            customerInput: {
                                email,
                                firstname,
                                lastname,
                                // You must send password because it is required
                                // when changing email.
                                password
                            }
                        }
                    });

                    await setCustomerPersonalInformation({
                        variables: {
                            customerUpdateInput: {
                                phone,
                                phone_pincode,
                                citizen_id
                            }
                        }
                    });
                }
                if (password && newPassword) {
                    await changeCustomerPassword({
                        variables: {
                            currentPassword: password,
                            newPassword: newPassword
                        }
                    });
                }
                // After submission, close the form if there were no errors.
                handleCancel(false);
            } catch {
                // Make sure any errors from the mutation are displayed.
                setDisplayError(true);

                // we have an onError link that logs errors, and FormError
                // already renders this error, so just return to avoid
                // triggering the success callback
                return;
            }
        },
        [
            setCustomerInformation,
            setCustomerPersonalInformation,
            handleCancel,
            changeCustomerPassword,
            initialValues
        ]
    );

    const errors = displayError
        ? [
            customerInformationUpdateError,
            customerPersonalInformationUpdateError,
            customerPasswordChangeError
        ]
        : [];

    return {
        handleCancel,
        formErrors: errors,
        handleSubmit,
        handleChangePassword,
        initialValues,
        isDisabled:
            isUpdatingCustomerInformation ||
            isUpdatingCustomerPersonalInformation ||
            isChangingCustomerPassword,
        isUpdateMode,
        isSignedIn,
        loadDataError,
        shouldShowNewPassword,
        showUpdateMode,
        deleteAccount,
        accountDeleteMsg : !isDeleteCustomer && deleteCustomerData && deleteCustomerData.deleteCustomer,
        setIsContinueClicked,
        isContinueClicked,
        isDeleteCustomer,
        isConfirmClicked,
        setIsConfirmClicked,
        setIsContinueSignIn,
        isContinueSignIn
    };
};
