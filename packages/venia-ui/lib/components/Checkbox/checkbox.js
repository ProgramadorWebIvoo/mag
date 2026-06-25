import React, { Fragment } from 'react';
import { bool, node, shape, string } from 'prop-types';
import { BasicCheckbox, asField } from 'informed';
import { compose } from 'redux';

import classify from '../../classify';
import { Message } from '../Field';
import { CheckSquare, Square } from 'react-feather';
import defaultClasses from './checkbox.css';
import { useTheme } from '../App/theme';

/* TODO: change lint config to use `label-has-associated-control` */
/* eslint-disable jsx-a11y/label-has-for */

const checkedIcon = <CheckSquare />;
const uncheckedIcon = <Square />;

/* eslint-enable jsx-a11y/label-has-for */

export const Checkbox = props => {
    const { classes, fieldState, id, label, message, ...rest } = props;
    const { value: checked } = fieldState;
    const icon = checked ? checkedIcon : uncheckedIcon;
    const { isDark } = useTheme();

    return (
        <Fragment>
            <label className={classes.root} htmlFor={id}>
                <BasicCheckbox
                    {...rest}
                    className={classes.input}
                    fieldState={fieldState}
                    id={id}
                />
                <span className={classes.icon}>{icon}</span>
                <span className={isDark ? classes.label_dark : classes.label}>{label}</span>
            </label>
            <Message fieldState={fieldState}>{message}</Message>
        </Fragment>
    );
};

// Same approach for defaultProps too
Checkbox.defaultProps = {
    classes: shape({
        icon: string,
        input: string,
        label: string,
        message: string,
        root: string
    }),
    field: string.isRequired,
    fieldState: shape({
        value: bool
    }).isRequired,
    id: string,
    label: node.isRequired,
    message: node
};

export default compose(
    classify(defaultClasses),
    asField
)(Checkbox);

