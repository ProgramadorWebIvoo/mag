import React, { Fragment } from 'react';
import { useIntl } from 'react-intl';
import { mergeClasses } from '../../classify';
import Field from '../Field';
import TextInput from '../TextInput';
import TextArea from '../TextArea';
import defaultClasses from './contactus.css';
import Button from '../Button';
import Password from '../Password';
import { isRequired } from '../../util/formValidators';

const Contactus1 = props => {
    const { classes: propClasses, shouldShowNewPassword } = props;
    const send = 'Send';
    const Contactuslabel = 'Contact Us';
    const { formatMessage } = useIntl();
    const classes = mergeClasses(defaultClasses, propClasses);
    const maybeNewPasswordField = shouldShowNewPassword ? (
        <div className={classes.newPassword}>
            <Password
                fieldName="newPassword"
                label={formatMessage({
                    id: 'global.newPassword',
                    defaultMessage: 'New Password'
                })}
                validate={combine([
                    isRequired,
                    [hasLengthAtLeast, 8],
                    validatePassword,
                    [isNotEqualToField, 'password']
                ])}
                isToggleButtonHidden={false}
            />
        </div>
    ) : null;

    return (
        <Fragment>
            <div className={classes.root}>
                <div>
                    <h1 className={classes.contactusdiv}>{Contactuslabel}</h1>
                </div>
                <div className={classes.firstname}>
                    <Field
                        id="firstname"
                        label={formatMessage({
                            id: 'global.firstName',
                            defaultMessage: 'First Name'
                        })}
                    >
                        <TextInput field="firstname" validate={isRequired} />
                    </Field>
                </div>

                <div className={classes.email}>
                    <Field
                        id="email"
                        label={formatMessage({
                            id: 'global.email',
                            defaultMessage: 'Email'
                        })}
                    >
                        <TextInput field="email" validate={isRequired} />
                    </Field>
                </div>
                <div className={classes.subject}>
                    <Field
                        id="email"
                        label={formatMessage({
                            id: 'global.subject',
                            defaultMessage: 'Subject'
                        })}
                    >
                        <TextInput field="subject" validate={isRequired} />
                    </Field>
                    <div className={classes.option}>
                        <TextArea
                            id="cardMessage"
                            field="cardMessage"
                            label={formatMessage({
                                id: 'cardMessage',
                                defaultMessage: 'Your Message'
                            })}
                        />
                    </div>
                    <div className={classes.editButtonContainer}>
                        <Button id="buttonofsend">{send}</Button>
                    </div>
                    {maybeNewPasswordField}
                </div>
            </div>
        </Fragment>
    );
};

export default Contactus1;
