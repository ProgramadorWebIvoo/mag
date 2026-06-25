import React, { useCallback, Suspense, useEffect } from 'react';
import { useIntl } from 'react-intl';
import { array, func, shape, string } from 'prop-types';
import { useToasts } from '@magento/peregrine';
import { useApp } from '@magento/peregrine/lib/talons/App/useApp';
import globalCSS from '../../index.css';

import { HeadProvider, StoreTitle } from '../Head';
import Main from '../Main';
import Mask from '../Mask';
import Routes from '../Routes';
import ToastContainer from '../ToastContainer';
import Icon from '../Icon';
import ReactGA from 'react-ga4';
import TagManager from 'react-gtm-module'

import {
    AlertCircle as AlertCircleIcon,
    CloudOff as CloudOffIcon,
    Wifi as WifiIcon
} from 'react-feather';
import '../../../../../firebase';
import { ThemeProvider, useTheme } from './theme';

const Navigation = React.lazy(() => import('../Navigation'));

const OnlineIcon = <Icon src={WifiIcon} attrs={{ width: 18 }} />;
const OfflineIcon = <Icon src={CloudOffIcon} attrs={{ width: 18 }} />;
const ErrorIcon = <Icon src={AlertCircleIcon} attrs={{ width: 18 }} />;
ReactGA.initialize('G-LDMMQ236VG');

const tagManagerArgs = {
    gtmId: 'GTM-NGQWG2PT',
    dataLayerName: 'PageDataLayer'
}
TagManager.initialize(tagManagerArgs)

const App = props => {
    const { markErrorHandled, renderError, unhandledErrors } = props;
    const { formatMessage } = useIntl();

    const [, { addToast }] = useToasts();

    const ERROR_MESSAGE = formatMessage({
        id: 'app.errorUnexpected',
        defaultMessage: 'Sorry! An unexpected error occurred.'
    });

    useEffect(() => {
        ReactGA.send({ hitType: "pageview", page: window.location.pathname });
      }, []);
      

    const { isDark } = useTheme();

    const handleIsOffline = useCallback(() => {
        addToast({
            type: 'error',
            icon: OfflineIcon,
            message: formatMessage({
                id: 'app.errorOffline',
                defaultMessage:
                    'You are offline. Some features may be unavailable.'
            }),
            timeout: 3000
        });
    }, [addToast, formatMessage]);

    const handleIsOnline = useCallback(() => {
        addToast({
            type: 'info',
            icon: OnlineIcon,
            message: formatMessage({
                id: 'app.infoOnline',
                defaultMessage: 'You are online.'
            }),
            timeout: 3000
        });
    }, [addToast, formatMessage]);

    const handleError = useCallback(
        (error, id, loc, handleDismissError) => {
            const errorToastProps = {
                icon: ErrorIcon,
                message: `${ERROR_MESSAGE}\nDebug: ${id} ${loc}`,
                onDismiss: remove => {
                    handleDismissError();
                    remove();
                },
                timeout: 15000,
                type: 'error'
            };

            addToast(errorToastProps);
        },
        [ERROR_MESSAGE, addToast]
    );

    const talonProps = useApp({
        handleError,
        handleIsOffline,
        handleIsOnline,
        markErrorHandled,
        renderError,
        unhandledErrors
    });

    const { hasOverlay, handleCloseDrawer } = talonProps;

    if (renderError) {
        return (
            <ThemeProvider>
                <HeadProvider>
                    <StoreTitle />
                    <Main isMasked={true} />
                    <Mask isActive={true} />
                    <ToastContainer />
                </HeadProvider>
            </ThemeProvider>
        );
    }

    return (
        <ThemeProvider>
            <HeadProvider>
                <StoreTitle />
                <Main isMasked={hasOverlay}>
                    <Routes />
                </Main>
                <Mask isActive={hasOverlay} dismiss={handleCloseDrawer} />
                <Suspense fallback={null}>
                    <Navigation />
                </Suspense>
                <ToastContainer />
            </HeadProvider>
        </ThemeProvider>
    );
};

App.propTypes = {
    markErrorHandled: func.isRequired,
    renderError: shape({
        stack: string
    }),
    unhandledErrors: array
};

App.globalCSS = globalCSS;

export default App;
