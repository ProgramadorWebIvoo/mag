import React, { Fragment, Suspense } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { Redirect } from '@magento/venia-drivers';
import { useAccountInformationPage } from '@magento/peregrine/lib/talons/AccountInformationPage/useAccountInformationPage';
import { useHistory } from 'react-router-dom'
import { mergeClasses } from '../../classify';
import Button from '../Button';
import { Message } from '../Field';
import { StoreTitle } from '../Head';
import { fullPageLoadingIndicator } from '../LoadingIndicator';
import { useAuthModal } from '@magento/peregrine/lib/talons/AuthModal/useAuthModal';
import defaultClasses from './accountInformationPage.css';
import AccountInformationPageOperations from './accountInformationPage.gql.js';
import { useTheme } from '../App/theme';
import { Delete } from 'react-feather';

const EditModal = React.lazy(() => import('./editModal.js'));
const AccountDeletePopup = React.lazy(() => import('./deleteCustomerMessageModal.js'));
const ConfirmDeletePopup = React.lazy(() => import('./confirmDelCustomerModal.js'));

const AccountInformationPage = props => {
    const classes = mergeClasses(defaultClasses, props.classes);

    // const { isDark, toggle } = useTheme();
    const { isDark } = useTheme();
    const history = useHistory();
    const talonProps = useAccountInformationPage({
        ...AccountInformationPageOperations
    });
    const {
        handleSignOut
    } = useAuthModal(props);

    const {
        handleCancel,
        formErrors,
        handleChangePassword,
        handleSubmit,
        initialValues,
        isDisabled,
        isSignedIn,
        isUpdateMode,
        loadDataError,
        shouldShowNewPassword,
        showUpdateMode,
        deleteAccount,
        accountDeleteMsg,
        setIsContinueClicked,
        isContinueClicked,
        isDeleteCustomer,
        isConfirmClicked,
        setIsConfirmClicked
    } = talonProps;
    const { formatMessage } = useIntl();

    console.log('initialValues', initialValues);

    if (!isSignedIn) {
        return <Redirect to="/" />;
    }
    console.log("accountDeleteMsg : ", accountDeleteMsg);
    const rootMessageClass = (accountDeleteMsg && accountDeleteMsg.message ? classes.message_open : classes.message);
    if (isDeleteCustomer) {
        return fullPageLoadingIndicator;
    }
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
    if (!initialValues) {
        return fullPageLoadingIndicator;
    } else {
        const { customer } = initialValues;
        const customerName = `${customer.firstname} ${customer.lastname}`;
        const passwordValue = '***********';
        const citizenIdValue = `${customer.citizen_id ? customer.citizen_id : ""}`;
        const phoneValue = `${customer.phone_pincode ? customer.phone_pincode : ""} ${customer.phone ? customer.phone : ""}`;

        const confirmPopupFunctionality = () => {
            history.push('/account-delete')
        };

        pageContent = (
            <Fragment>
                <div className={classes.accountDetails}>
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
                        <span className={classes.passwordLabel}>
                            <FormattedMessage
                                id={'global.password'}
                                defaultMessage={'Password'}
                            />
                        </span>
                        <span className={classes.passwordValue}>
                            {passwordValue}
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
                    <div className={classes.editButtonContainer}>
                        <Button
                            className={classes.editInformationButton}
                            disabled={false}
                            onClick={confirmPopupFunctionality}
                            priority="normal"
                        >
                            <FormattedMessage id={'accountInformationPage.deleteAccount'} defaultMessage={'Delete Account'} />
                        </Button>
                        <Button
                            className={classes.editInformationButton}
                            disabled={false}
                            onClick={showUpdateMode}
                            priority="normal"
                        >
                            <FormattedMessage id={'global.editButton'} defaultMessage={'Edit'} />
                        </Button>
                    </div>
                    {/* <div className={classes.lineItemsContainer}>
                        <h6>Theme</h6>
                        <button
                            style={{
                                border: isDark ? '1px solid white' : '1px solid gray',
                                color: isDark ? 'white' : 'black'
                            }}
                            onClick={toggle}
                        >
                            {isDark ? 'Light' : 'Dark'}
                        </button>
                    </div> */}
                </div>
                <Suspense fallback={null}>
                    <EditModal
                        formErrors={formErrors}
                        initialValues={customer}
                        isDisabled={isDisabled}
                        isOpen={isUpdateMode}
                        onCancel={handleCancel}
                        onChangePassword={handleChangePassword}
                        onSubmit={handleSubmit}
                        shouldShowNewPassword={shouldShowNewPassword}
                    />
                </Suspense>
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
                    id: 'accountInformationPage.titleAccount',
                    defaultMessage: 'Account Information'
                })}
            </StoreTitle>
            <h1 className={classes.title}>
                <FormattedMessage
                    id={'accountInformationPage.accountInformation'}
                    defaultMessage={'Account Information'}
                />
            </h1>
            {errorMessage ? errorMessage : pageContent}
        </div>
    );
};

export default AccountInformationPage;
