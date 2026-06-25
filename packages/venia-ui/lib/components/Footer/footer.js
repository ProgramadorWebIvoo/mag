import React from 'react';
import { Facebook, Instagram, Twitter, Mail } from 'react-feather';
import { FormattedMessage } from 'react-intl';
import { Link, Redirect } from 'react-router-dom';
import { shape, string } from 'prop-types';
import Newsletter from '../Newsletter';
import Footer1 from './footer1';
import { mergeClasses } from '../../classify';
import defaultClasses from './footer.css';
import TextInput from '../TextInput';
import Logo from '@magento/venia-ui/lib/components/Logo';
import appleLogo from "./images/apple.png"
import googleLogo from "./images/google.png"
import { useTheme } from '../App/theme';


import {
    DEFAULT_LINKS,
    your_window,
    signin_window,
    Suscribenewletter,
    emailidentry
} from './sampleData';

const Footer = props => {
    const { links } = props;
    const classes = mergeClasses(defaultClasses, props.classes);
    const { isDark } = useTheme();

    const linkGroups = Array.from(links, ([groupKey, linkProps]) => {
        const linkElements = Array.from(linkProps, ([text, path]) => {
            const itemKey = `text: ${text} path:${path}`;
            const child = path ? (
                <Link className={classes.link} to={path}>
                    <FormattedMessage id={text} defaultMessage={text} />
                </Link>
            ) : (
                <span className={classes.label}>
                    <FormattedMessage id={text} defaultMessage={text} />
                </span>
            );

            return (
                <li key={itemKey} className={classes.linkItem}>
                    {child}
                </li>
            );
        });

        return (
            <ul key={groupKey} className={classes.linkGroup}>
                {linkElements}
            </ul>
        );
    });
    const emailidtext = 'info@ivoo.com';
    const emailidbtn = 'Subscribe';

    return (
        <footer className={isDark ? classes.root_dark : classes.root }>
            <div className={classes.links}>
                <div className={classes.firstColumnfooter}>
                    <Link className={classes.logo} to="/">
                        <Logo />
                    </Link>
                    <h3 className={classes.technologytextfooter}>
                        <FormattedMessage
                            id={'footer.technologytextfooter'}
                            defaultMessage={your_window}
                        />
                    </h3>
                    <div className={classes.socialblock}>
                        <h3 className={classes.Signinfooter}>
                            <FormattedMessage
                                id={'footer.Signinfooter'}
                                defaultMessage={signin_window}
                            />
                        </h3>
                        <ul className={classes.socialLinks}>
                            <li>
                                <a class='social-icon-link Instagram' href='https://www.instagram.com/ivoovenezuela/'
                                    target='_blank' aria-label='Instagram' >
                                    <Instagram size={20} />
                                </a>
                            </li>
                            <li>
                                <a class='social-icon-link Facebook' href='https://www.facebook.com/ivoovenezuela/'
                                    target='_blank' aria-label='Facebook' >
                                    <Facebook size={20} />
                                </a>

                            </li>
                            <li>
                                <a class='social-icon-link Twitter' href='https://twitter.com/ivoovenezuela/'
                                    target='_blank' aria-label='Twitter' >
                                    <Twitter size={20} />
                                </a>

                            </li>
                            <li>
                                <a class='social-icon-link Tiktok' href='https://www.tiktok.com/@ivoovenezuela/'
                                    target='_blank' aria-label='Tiktok' >
                                    {/* <Twitter size={20} /> */}
                                    <svg fill="#FFFFFF" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24px" height="24px">
                                        <path d="M 6 3 C 4.3550302 3 3 4.3550302 3 6 L 3 18 C 3 19.64497 4.3550302 21 6 21 L 18 21 C 19.64497 21 21 19.64497 21 18 L 21 6 C 21 4.3550302 19.64497 3 18 3 L 6 3 z M 6 5 L 18 5 C 18.56503 5 19 5.4349698 19 6 L 19 18 C 19 18.56503 18.56503 19 18 19 L 6 19 C 5.4349698 19 5 18.56503 5 18 L 5 6 C 5 5.4349698 5.4349698 5 6 5 z M 12 7 L 12 14 C 12 14.56503 11.56503 15 11 15 C 10.43497 15 10 14.56503 10 14 C 10 13.43497 10.43497 13 11 13 L 11 11 C 9.3550302 11 8 12.35503 8 14 C 8 15.64497 9.3550302 17 11 17 C 12.64497 17 14 15.64497 14 14 L 14 10.232422 C 14.616148 10.671342 15.259118 11 16 11 L 16 9 C 15.952667 9 15.262674 8.7809373 14.78125 8.3613281 C 14.299826 7.941719 14 7.4149911 14 7 L 12 7 z" />
                                    </svg>
                                </a>

                            </li>
                        </ul>
                    </div>
                    <div className={classes.maillink}>
                        <ul className={classes.socialLinks}>
                            <li>
                                <Mail size={20} />
                            </li>
                            {/* <div><a href={"mailto:" + emailidtext} style={{ color: 'black', fontSize: 16 }}>{emailidtext}</a></div> */}
                            <div><a href={"mailto:" + emailidtext} className={classes.mailTo}>{emailidtext}</a></div>
                        </ul>
                    </div>
                </div>
                <div className={classes.linkdeddiv}>{linkGroups}</div>

                <div className={classes.callout}>
                    <h3 className={classes.calloutHeading}>
                        <FormattedMessage
                            id={'footer.followText'}
                            defaultMessage={Suscribenewletter}
                        />
                    </h3>
                    <Newsletter />
                    <Footer1 />
                </div>
            </div>
            <div className={classes.footerBottom}>
                <div className={classes.footerBottomContainer}>
                    <div className={classes.copyRight}>
                        <div>Copyright © 2022, IVOO.Com. </div>
                        <div>Todos Los Derechos Reservados</div>
                    </div>
                    <div>
                        <div className={classes.downloadLinks}>
                            <div className={classes.downloadLinksTitle}>
                                <span>Descarga nuestra App en:</span>
                            </div>
                            <div className={classes.downloadLinksIcon}>
                                <a target='_blank' href="https://apps.apple.com/us/app/ivoo/id1479559802">
                                    <img className={classes.appleLogo} src={appleLogo} alt="apple-logo" />
                                </a>
                                <a target='_blank' href='https://play.google.com/store/apps/details?id=com.ivoo.android'>
                                    <img className={classes.googleLogo} src={googleLogo} alt="google-logo" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

Footer.defaultProps = {
    links: DEFAULT_LINKS
};

Footer.propTypes = {
    classes: shape({
        root: string
    })
};
