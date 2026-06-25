import React from 'react';

import { FormattedMessage } from 'react-intl';
import { Link } from 'react-router-dom';
import { shape, string } from 'prop-types';
import { mergeClasses } from '../../classify';
import defaultClasses from './footer1.css';
import { DEFAULT_LINKS1 } from './sampleData';
import { useTheme } from '../App/theme';

const Footer = props => {
    const { links } = props;
    const classes = mergeClasses(defaultClasses, props.classes);
    const { isDark } = useTheme();

    const linkGroups1 = Array.from(links, ([groupKey, linkProps]) => {
        const linkElements = Array.from(linkProps, ([text, path]) => {
            const itemKey = `text: ${text} path:${path}`;
            const child = path ? (
                <Link className={classes.link} to={path}>
                    <FormattedMessage id={text} defaultMessage={text} />
                </Link>
            ) : (
                <a href='#' className={classes.label}>
                    <FormattedMessage id={text} defaultMessage={text} />
                </a>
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

    return (
        <footer className={isDark ? classes.root_dark : classes.root}>
            <div className={classes.links}>{linkGroups1}</div>
        </footer>
    );
};

export default Footer;

Footer.defaultProps = {
    links: DEFAULT_LINKS1
};
Footer.propTypes = {
    classes: shape({
        root: string
    })
};
