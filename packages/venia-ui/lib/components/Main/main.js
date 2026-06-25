import React, { useEffect } from 'react';
import { bool, shape, string } from 'prop-types';
import { useScrollLock } from '@magento/peregrine';
import { useCmsPage } from '@magento/peregrine/lib/talons/Home/useHomePage';
import Saleswidget from '../SalesWidget/Saleswidget';
import { mergeClasses } from '../../classify';
import Footer from '../Footer';
import Header from '../Header';
import defaultClasses from './main.css';
import { useHistory } from 'react-router-dom';
import { useTheme } from '../App/theme';

const DENIED_OTHER_PAGES_ROUTES = ['/'];
import { requestForToken } from '../../../../../firebase';

const Main = props => {
    const { children, isMasked } = props;

    const talonProps = useCmsPage();
    const { salesWidget, salesCurrentDate } = talonProps;
    const classes = mergeClasses(defaultClasses, props.classes);
    const { isDark } = useTheme();

    const rootClass = isMasked ? (isDark ? classes.root_masked_dark : classes.root_masked) : (isDark ? classes.root_dark : classes.root);
    const pageClass = isMasked ? classes.page_masked : classes.page;
    const history = useHistory();
    const showSalesWidget = DENIED_OTHER_PAGES_ROUTES.includes(
        history.location.pathname
    );
    var SalesData = null
    if (salesWidget) {
        SalesData = salesWidget.section1[0].children;
    }
    useScrollLock(isMasked);


    // const requestForToken = () => {
    //     return getToken(getMessaging(), {
    //         vapidKey:
    //             'BLdddEG-a5XY0LsdAFjup5BhXRyaqk-I29mihseHVilTPJ_U9n6Usg4Xq_YAVcMdoc82WTFmy6FJKwRGVMauaQo'
    //     })
    //         .then(currentToken => {
    //             if (currentToken) {
    //                 console.log('current token for client: ', currentToken);
    //                 // Perform any other neccessary action with the token
    //             } else {
    //                 // Show permission request UI
    //                 console.log(
    //                     'No registration token available. Request permission to generate one.'
    //                 );
    //             }
    //         })
    //         .catch(err => {
    //             console.log('An error occurred while retrieving token. ', err);
    //         });
    // };

    useEffect(() => {
        requestForToken();
    }, []);
    const SalesWidgetContent = () => {
        if (showSalesWidget == true) {
            return (
                <div className="header-sales-widget">
                    <div className="sales-widget">
                        {SalesData
                            ? SalesData.map((item, idx) => (
                                <Saleswidget
                                    key={idx}
                                    SalesData={item}
                                    salesCurrentDate={salesCurrentDate}
                                />
                            ))
                            : ''}
                    </div>
                </div>
            )
        } else {
            return (<></>)
        }
    }

    return (
        <main className={rootClass}>
            <Header />
            <SalesWidgetContent />
            <div className={pageClass}>{children}</div>
            <Footer />
        </main>
    );
};

export default Main;

Main.propTypes = {
    classes: shape({
        page: string,
        page_masked: string,
        root: string,
        root_masked: string
    }),
    isMasked: bool
};
