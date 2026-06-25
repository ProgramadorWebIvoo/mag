import React from 'react';
import { func, shape, string } from 'prop-types';
import { FormattedMessage } from 'react-intl';

import { Link } from '@magento/venia-drivers';
import { mergeClasses } from '@magento/venia-ui/lib/classify';
import { useAccountMenuItems } from '@magento/peregrine/lib/talons/AccountMenu/useAccountMenuItems';
import { useHistory } from 'react-router-dom';
import defaultClasses from './accountMenuItems.css';
import { useTheme } from '../App/theme';

const DENIED_ChECKOUT_PAGE = ['/checkout'];
const AccountMenuItems = props => {
    const { onSignOut } = props;

    const talonProps = useAccountMenuItems({ onSignOut });
    const { handleSignOut, menuItems } = talonProps;
    const history = useHistory();
    const disabledMenus = DENIED_ChECKOUT_PAGE.includes(
        history.location.pathname
    );

    const classes = mergeClasses(defaultClasses, props.classes);
    const { isDark, toggle } = useTheme();

    const menu = menuItems.map(item => {
        return (
            <Link className={isDark ? classes.link_dark : classes.link} key={item.name} to={item.url}>
                <FormattedMessage id={item.id} defaultMessage={item.name} />
            </Link>
        );
    });

    const themeModeText = (isDark
        ? <FormattedMessage id={'accountMenu.lightModeText'} defaultMessage={'Light mode'} />
        : <FormattedMessage id={'accountMenu.darkModeText'} defaultMessage={'Dark mode'} />
    );

    const menuThemeMode = (
        <Link className={isDark ? classes.link_dark : classes.link} onClick={event => toggle()}>
            {themeModeText}
        </Link>
    );

    return (
        <div className={classes.root}>

            {menu}
            {menuThemeMode}
            {
                <button
                    className={classes.signOut}
                    onClick={handleSignOut}
                    type="button"
                >
                    <FormattedMessage
                        id={'accountMenu.signOutButtonText'}
                        defaultMessage={'Sign Out'}
                    />
                </button>
            }
        </div>
    );
};

export default AccountMenuItems;

AccountMenuItems.propTypes = {
    classes: shape({
        link: string,
        signOut: string
    }),
    onSignOut: func
};
