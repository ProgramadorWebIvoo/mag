
import React, { Component, Fragment } from 'react';
import { arrayOf, node, number, oneOfType, shape, string } from 'prop-types';
import { BasicSelect, Option, asField } from 'informed';
import { compose } from 'redux';

import classify from '../../classify';
import { FieldIcons, Message } from '../Field';
import defaultClasses from './select.css';
import { useTheme } from '../App/theme';


import Icon from '../Icon';
import { ChevronDown as ChevronDownIcon } from 'react-feather';

const arrow = <Icon src={ChevronDownIcon} size={24} />;

export const Select = (props) => {
    const { classes, fieldState, items, message, ...rest } = props;
    const { isDark } = useTheme();
    const options = items.map(
        ({ disabled = null, hidden = null, label, value, key = value }) => (
            <Option disabled={disabled} hidden={hidden} key={key} value={value}>
                {label || (value != null ? value : '')}
            </Option>
        )
    );

    const inputClass = fieldState.error ? isDark ? classes.input_error_dark : classes.input_error
        : isDark ? classes.input_dark : classes.input;
    return (
        <Fragment>
            <FieldIcons after={arrow}>
                <BasicSelect
                    {...rest}
                    fieldState={fieldState}
                    className={inputClass}
                >
                    {options}
                </BasicSelect>
            </FieldIcons>
            <Message fieldState={fieldState}>{message}</Message>
        </Fragment>
    );
};

// Same approach for defaultProps too
Select.defaultProps = {
    classes: shape({
        input: string
    }),
    field: string.isRequired,
    fieldState: shape({
        value: oneOfType([number, string])
    }),
    items: arrayOf(
        shape({
            key: oneOfType([number, string]),
            label: string,
            value: oneOfType([number, string])
        })
    ),
    message: node
};

export default compose(
    classify(defaultClasses),
    asField
)(Select);
