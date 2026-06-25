import React, { useCallback, useEffect } from 'react';
import { arrayOf, func, node, shape, string } from 'prop-types';

import { mergeClasses } from '../../classify';
import Button from '../Button';
import ReactGA from 'react-ga4';
import defaultClasses from './accountLink.css';

const AccountLink = props => {
    const { children, onClick } = props;
    const [icon, text] = children;
    const classes = mergeClasses(defaultClasses, props.classes);
    console.log("req-page",window.location.pathname);
    useEffect(() => {
        ReactGA.send({ hitType: "pageview", page: window.location.pathname });
      }, []);

    const handleClick = useCallback(() => {
        if (typeof onClick === 'function') {
            onClick();
        }
    }, [onClick]);

    return (
        <Button classes={classes} onClick={handleClick}>
            <span className={classes.icon}>{icon}</span>
            <span className={classes.text}>{text}</span>
        </Button>
    );
};

export default AccountLink;

AccountLink.propTypes = {
    children: arrayOf(node).isRequired,
    classes: shape({
        content: string,
        icon: string,
        root: string,
        root_highPriority: string,
        root_lowPriority: string,
        root_normalPriority: string,
        text: string
    }),
    onClick: func
};
