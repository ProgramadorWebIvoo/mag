
import React, { Component } from 'react';

import classify from '../../classify';
import defaultClasses from './richText.css';
import { useTheme } from '../App/theme';

const toHTML = str => ({ __html: str });

export const RichText = props => {
    const { classes, content } = props;
    const { isDark } = useTheme();
    return (
        <div
            className={isDark ? classes.root_dark : classes.root}
            dangerouslySetInnerHTML={toHTML(content)}
        />
    );
};

export default classify(defaultClasses)(RichText);
