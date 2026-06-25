import React, { Component, Fragment } from 'react';
import { node, number, oneOfType, shape, string } from 'prop-types';
import { BasicText, asField } from 'informed';
import { compose } from 'redux';

import classify from '../../classify';
import { FieldIcons, Message } from '../Field';
import defaultClasses from './textInput.css';
import { useTheme } from '../App/theme';


export const TextInput = (props) => {

    const { isDark } = useTheme();
    const { after,
        before,
        classes,
        fieldState,
        message,
        ...rest } = props

    const inputClass = fieldState.error
        ? isDark ? classes.input_error_dark : classes.input_error
        : isDark ? classes.input_dark : classes.input;

    console.log("inputClass", inputClass)
    return (
        <Fragment>
            <FieldIcons after={after} before={before}>
                <BasicText
                    {...rest}
                    fieldState={fieldState}
                    className={inputClass}
                />
            </FieldIcons>
            <Message fieldState={fieldState}>{message}</Message>
        </Fragment>
    )
}

// Same approach for defaultProps too
TextInput.defaultProps = {
    // after: node,
    // before: node,
    classes: shape({
        input: string
    }),
    fieldState: shape({
        value: oneOfType([string, number])
    }),
    message: node,
};


export default compose(
    classify(defaultClasses),
    asField
)(TextInput);
