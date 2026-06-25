import React, { Component } from 'react';
import { Circle } from 'react-feather';
import { node, shape, string } from 'prop-types';
import { Radio } from 'informed';

import classify from '../../classify';
import defaultClasses from './radio.css';
import { useTheme } from '../App/theme';

/* TODO: change lint config to use `label-has-associated-control` */
/* eslint-disable jsx-a11y/label-has-for */

export const RadioOption = props => {
    const { classes, id, label, value, ...rest } = props;
    const { isDark } = useTheme();

    return (
        <label className={classes.root} htmlFor={id}>
            <Radio
                {...rest}
                className={classes.input}
                id={id}
                value={value}
            />
            <span className={classes.icon}>
                <Circle />
            </span>
            <span className={classes.label} style={{ color: isDark ? '#fff' : '#000' }}>
                {label || (value != null ? value : '')}
            </span>
        </label>
    );
}

RadioOption.defaultProps = {
    classes: shape({
        input: string,
        label: string,
        root: string,
        icon: string
    }),
    label: node.isRequired,
    value: node.isRequired
}

/* eslint-enable jsx-a11y/label-has-for */

export default classify(defaultClasses)(RadioOption);
