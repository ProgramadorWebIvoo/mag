import React, { useEffect } from 'react';
import { useNavigation } from '@magento/peregrine/lib/talons/Navigation/useNavigation';
import AuthModal from '../AuthModal';
import { useUserContext } from '../../../../peregrine/lib/context/user';

const MyAccountMobile = () => {
    const [{ isSignedIn }] = useUserContext();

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
        <AuthModal
            closeDrawer={handleClose}
            showCreateAccount={showCreateAccount}
            showForgotPassword={showForgotPassword}
            showMainMenu={showMainMenu}
            showMyAccount={showMyAccount}
            showSignIn={showSignIn}
            view={view}
        />
    ) : null;

    useEffect(() => {
        if (isSignedIn) {
            showMyAccount();
        } else {
            showSignIn();
        }
    }, [isSignedIn, showSignIn, showMyAccount]);

    return (
        <div>
            <div>{authModal}</div>
        </div>
    );
};

export default MyAccountMobile;
