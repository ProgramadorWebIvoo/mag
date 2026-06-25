import React, { Fragment, Suspense, useEffect } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { Redirect } from '@magento/venia-drivers';
import { useAccountInformationPage } from '@magento/peregrine/lib/talons/AccountInformationPage/useAccountInformationPage';

import { mergeClasses } from '../../classify.js';
import Button from '../Button/index.js';
import { Message } from '../Field/index.js';
import { StoreTitle } from '../Head/index.js';
import { fullPageLoadingIndicator } from '../LoadingIndicator/index.js';
import { useAuthModal } from '@magento/peregrine/lib/talons/AuthModal/useAuthModal';
import defaultClasses from './deleteAccount.css';
import AccountInformationPageOperations from '../AccountInformationPage/accountInformationPage.gql.js';
import { useTheme } from '../App/theme.js';
import { useUserContext } from '@magento/peregrine/lib/context/user.js';
import { useNavigation } from '@magento/peregrine/lib/talons/Navigation/useNavigation';
import AuthModal from '../AuthModal';

const AccountDeletePopup = React.lazy(() => import('../AccountInformationPage/deleteCustomerMessageModal.js'));
const ConfirmDeletePopup = React.lazy(() => import('../AccountInformationPage/confirmDelCustomerModal.js'));

const deleteAccountPage = props => {

    const [{ isSignedIn }] = useUserContext();

    const classes = mergeClasses(defaultClasses, props.classes);
    const {
        hasModal,
        handleClose,
        showCreateAccount,
        showForgotPassword,
        showMainMenu,
        showMyAccount,
        showSignIn,
        view
    } = useNavigation();

    const authModal = hasModal ? (
        <>
            <div className={classes.authTitle}>
            <span>
            <FormattedMessage
                id={'accountInformationPage.authModelTitle'}
                defaultMessage={
                    'It looks like you have not logged in yet. To continue, please log in to your account.'
                }
            />
            </span>
            </div>
            <AuthModal
                closeDrawer={handleClose}
                //showCreateAccount={showCreateAccount}
                showForgotPassword={showForgotPassword}
                showMainMenu={showMainMenu}
                showMyAccount={showMyAccount}
                showSignIn={showSignIn}
                view={view}
            />
        </>
    ) : null;

    useEffect(() => {
        if (!isSignedIn) {
            showSignIn();
        }
    }, [isSignedIn, showSignIn]);


    // const { isDark, toggle } = useTheme();
    // const { isDark } = useTheme();

    const talonProps = useAccountInformationPage({
        ...AccountInformationPageOperations
    });
    const {
        handleSignOut
    } = useAuthModal(props);

    const {
        loadDataError,
        initialValues,
        deleteAccount,
        accountDeleteMsg,
        setIsContinueClicked,
        isContinueClicked,
        isDeleteCustomer,
        isConfirmClicked,
        setIsConfirmClicked,
        setIsContinueSignIn,
        isContinueSignIn
    } = talonProps;
    const { formatMessage } = useIntl();

    // console.log('initialValues', initialValues);

    // // if (!isSignedIn) {
    // //     return <Redirect to="/" />;
    // // }
    console.log("accountDeleteMsg : ", accountDeleteMsg);
    const rootMessageClass = (accountDeleteMsg && accountDeleteMsg.message ? classes.message_open : classes.message);
    if (isDeleteCustomer) {
        return fullPageLoadingIndicator;
    }
    const continueSignInButton = () => {
        setIsContinueSignIn(true);
    }

    const confirmPopupFunctionality = () => {
        setIsConfirmClicked(true);
    };
    const errorMessage = loadDataError ? (
        <Message>
            <FormattedMessage
                id={'accountInformationPage.errorTryAgain'}
                defaultMessage={
                    'Something went wrong. Please refresh and try again.'
                }
            />
        </Message>
    ) : null;

    let pageContent = null;
    let pageDetail = null;
    let deleteInfo = null;

    deleteInfo = (
        <ul>
            <h3 className={classes.title}>Vas a eliminar tu cuenta, esta acción eliminará la siguiente</h3>
            <li>Su cuenta de inicio de sesión</li>
            <li>Los detalles de tu perfil</li>
            <li>Los artículos de su carrito actual, excepto los detalles del pedido realizado anteriormente.</li>
            <li>Tus tarjetas de pago registradas, en su caso.</li>
            <span>Nota: Si tiene un pedido activo, no puede eliminar la cuenta.</span>
        </ul>
    );

    pageDetail = (
        <div className={classes.accountDetails}>
            {deleteInfo}
            <div className={classes.editButtonContainer}>
                <Button
                    className={classes.editInformationButton}
                    disabled={false}
                    onClick={continueSignInButton}
                    priority="normal"
                >
                    <FormattedMessage id={'accountInformationPage.continuedeleteAccount'} defaultMessage={'Continue to delete my account'} />
                </Button>
            </div>
        </div>
    );
    if (!initialValues && isContinueSignIn && isSignedIn) {
        return fullPageLoadingIndicator;
    }
    if (initialValues) {
        const { customer } = initialValues;
        const customerName = `${customer.firstname} ${customer.lastname}`;
        const passwordValue = '***********';
        const citizenIdValue = `${customer.citizen_id ? customer.citizen_id : ""}`;
        const phoneValue = `${customer.phone_pincode ? customer.phone_pincode : ""} ${customer.phone ? customer.phone : ""}`;
        
        pageContent = (
            <Fragment>
                <div className={classes.accountDetails}>
                    {deleteInfo}
                    {initialValues &&
                        <div className={classes.lineItemsContainer}>
                            <span className={classes.nameLabel}>
                                <FormattedMessage
                                    id={'global.name'}
                                    defaultMessage={'Name'}
                                />
                            </span>
                            <span className={classes.nameValue}>
                                {customerName}
                            </span>
                            <span className={classes.emailLabel}>
                                <FormattedMessage
                                    id={'global.email'}
                                    defaultMessage={'Email'}
                                />
                            </span>
                            <span className={classes.emailValue}>
                                {customer.email}
                            </span>
                            <span className={classes.citizenIdLabel}>
                                <FormattedMessage
                                    id={'global.citizen_id'}
                                    defaultMessage={'Citizen ID'}
                                />
                            </span>
                            <span className={classes.citizenIdValue}>
                                {citizenIdValue}
                            </span>
                            <span className={classes.phoneLabel}>
                                <FormattedMessage id={'global.[phone]'} defaultMessage={'Phone Number'} />
                            </span>
                            <span className={classes.phoneValue}>{phoneValue}</span>
                        </div>
                    }
                    <div className={classes.editButtonContainer}>
                        <Button
                            className={classes.editInformationButton}
                            disabled={false}
                            onClick={confirmPopupFunctionality}
                            priority="normal"
                        >
                            <FormattedMessage id={'accountInformationPage.deleteAccount'} defaultMessage={'Delete Account'} />
                        </Button>
                    </div>
                </div>
                <div className={classes.rootMessageClass}>

                    {console.log("isContinueClicked :", isContinueClicked)}
                    {isConfirmClicked &&
                        <ConfirmDeletePopup
                            deleteAccount={deleteAccount}
                            setIsConfirmClicked={setIsConfirmClicked}
                        />}
                </div>
                <div className={classes.rootMessageClass}>
                    {console.log("isContinueClicked :", isContinueClicked)}
                    {isContinueClicked && accountDeleteMsg && accountDeleteMsg.message &&
                        <AccountDeletePopup
                            popupMsg={accountDeleteMsg.message}
                            popupResult={accountDeleteMsg.result}
                            setIsContinueClicked={setIsContinueClicked}
                            onSignOut={handleSignOut}
                        />}
                </div>
            </Fragment>
        );
    }
    return (
        <div className={classes.root}>
            <StoreTitle>
                {formatMessage({
                    id: 'accountInformationPage.deleteAccount',
                    defaultMessage: 'Delete Account'
                })}
            </StoreTitle>
            <h1 className={classes.title}>
                <FormattedMessage
                    id={'accountInformationPage.deleteAccountPage'}
                    defaultMessage={'Delete Account Page'}
                />
            </h1>

            {console.log("isContinueSignIn :", isContinueSignIn)}
            {console.log("isSignedIn :", isSignedIn)}
            {isSignedIn && pageDetail && pageContent}
            {!isSignedIn && !isContinueSignIn && pageDetail}

            {!isSignedIn && isContinueSignIn && <div>{authModal}</div>}
        </div>
    );
};

export default deleteAccountPage;
