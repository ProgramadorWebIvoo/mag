import React, {useEffect} from 'react';
import { func, shape, string } from 'prop-types';

import { useMyAccount } from '@magento/peregrine/lib/talons/MyAccount/useMyAccount';

import { mergeClasses } from '../../classify';
import AccountMenuItems from '../AccountMenu/accountMenuItems';
import defaultClasses from './myAccount.css';
import ReactGA from 'react-ga4';

const MyAccount = props => {
    const { classes: propClasses, onSignOut, onClose } = props;
    const classes = mergeClasses(defaultClasses, propClasses);
    console.log("req-page",window.location.pathname);
    useEffect(() => {
        ReactGA.send({ hitType: "pageview", page: window.location.pathname });
      }, []);

    const talonProps = useMyAccount({
        onSignOut: onSignOut,
        onClose: onClose
    });
    const { handleSignOut, handleClose } = talonProps;

    return (
        <div className={classes.root}>
            <AccountMenuItems onSignOut={handleSignOut} onClose={handleClose} />
        </div>
    );
};

export default MyAccount;

MyAccount.propTypes = {
    classes: shape({
        actions: string,
        root: string,
        subtitle: string,
        title: string,
        user: string
    }),
    onSignOut: func.isRequired
};
