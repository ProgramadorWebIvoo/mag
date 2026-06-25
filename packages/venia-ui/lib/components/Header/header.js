import React, { Fragment, Suspense, useState, useEffect } from 'react';
import { shape, string } from 'prop-types';

import Logo from '../Logo';
import { Link, resourceUrl, Route } from '@magento/venia-drivers';

import AccountTrigger from './accountTrigger';
import CartTrigger from './cartTrigger';
import NavTrigger from './navTrigger';
import SearchTrigger from './searchTrigger';
import OnlineIndicator from './onlineIndicator';
import { useHeader } from '@magento/peregrine/lib/talons/Header/useHeader';

import { mergeClasses } from '../../classify';
import defaultClasses from './header.css';
import PageLoadingIndicator from '../PageLoadingIndicator';
import StoreSwitcher from './storeSwitcher';
import CurrencySwitcher from './currencySwitcher';
//import MegaMenu from '../MegaMenu';
import MenuCategory from '../MenuCategory/menuCategory';
import Bottomlinks from './bottomlinks';
const SearchBar = React.lazy(() => import('../SearchBar'));
import { useTheme } from '../App/theme';

const Header = props => {
    const sizeofscreenfix = '961';
    const {
        handleSearchTriggerClick,
        hasBeenOffline,
        isOnline,
        isPageLoading,
        isSearchOpen,
        searchRef,
        searchTriggerRef
    } = useHeader();

    const classes = mergeClasses(defaultClasses, props.classes);
    const { isDark } = useTheme();

    const rootClass = (isSearchOpen ?
        (isDark ? classes.open_dark : classes.open) :
        (isDark ? classes.closed_dark : classes.closed));

    const searchBarFallback = (
        <div className={classes.searchFallback} ref={searchRef}>
            <div className={classes.input}>
                <div className={classes.loader} />
            </div>
        </div>
    );
    const searchBar = isSearchOpen ? (
        <Suspense fallback={searchBarFallback}>
            <Route>
                <SearchBar isOpen={isSearchOpen} isSearchOpen={false} ref={searchRef} />
            </Route>
        </Suspense>
    ) : null;
    const pageLoadingIndicator = isPageLoading ? (
        <PageLoadingIndicator />
    ) : null;

    const [windowSize, setWindowSize] = useState([window.innerWidth]);
    useEffect(() => {
        const handleWindowResize = () => {
            setWindowSize(window.innerWidth);
        };

        window.addEventListener('resize', handleWindowResize);

        return () => {
            window.removeEventListener('resize', handleWindowResize);
        };
    });
    const windowsizeresponsive = windowSize;

    return (
        <Fragment>
            <div className={classes.switchersContainer}>
                <div className={classes.switchers}>
                    {/* <StoreSwitcher />
                    <CurrencySwitcher /> */}
                </div>
            </div>
            <header id="header" className={rootClass}>
                <div className={classes.toolbar}>
                    <div className={classes.primaryActions}>
                        {windowsizeresponsive >= '960' ||
                            (window.innerWidth >= '1280' && <NavTrigger />)}
                    </div>
                    {/* {pageLoadingIndicator} */}
                    <OnlineIndicator
                        hasBeenOffline={hasBeenOffline}
                        isOnline={isOnline}
                    />
                    <Link
                        to={resourceUrl('/')}
                        className={classes.logoContainer}
                    >
                        <Logo classes={{ logo: classes.logo }} />
                    </Link>
                    {/* <MegaMenu /> */}

                    <MenuCategory />

                    {/* {searchBar} */}
                    {windowsizeresponsive >= '960' ||
                        window.innerWidth >= '1280' ? (
                        <Suspense fallback={searchBarFallback}>
                            <Route>
                                <SearchBar isOpen={true} isSearchOpen={false} ref={searchRef} />
                            </Route>
                        </Suspense>
                    ) : null}


                    <div className={classes.secondaryActions}>
                        {windowsizeresponsive >= '960' ||
                            window.innerWidth >= '1280' ? (
                            <>
                                {/* <SearchTrigger
                                    onClick={handleSearchTriggerClick}
                                    ref={searchTriggerRef}
                                /> */}
                                <AccountTrigger />
                                <CartTrigger />
                            </>
                        ) : null}
                    </div>
                </div>
            </header>
            {sizeofscreenfix <= windowsizeresponsive ||
                window.innerWidth >= '1280' ? null : (
                <Bottomlinks />
            )}
        </Fragment>
    );
};

Header.propTypes = {
    classes: shape({
        closed: string,
        logo: string,
        open: string,
        primaryActions: string,
        secondaryActions: string,
        toolbar: string,
        switchers: string,
        switchersContainer: string
    })
};

export default Header;
