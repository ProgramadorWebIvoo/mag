/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { Fragment } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { Form, Text } from 'informed';
import { arrayOf, bool, func, number, shape, string } from 'prop-types';
import { useCustomerForm } from '@magento/peregrine/lib/talons/CheckoutPage/ShippingInformation/AddressForm/useCustomerForm';
import RadioOption from '@magento/venia-ui/lib/components/RadioGroup';
import { mergeClasses } from '../../../../classify';
import { isRequired } from '../../../../util/formValidators';
import Button from '../../../Button';
import Checkbox from '../../../Checkbox';
import Country from '../../../Country';
import Field, { Message } from '../../../Field';
import FormError from '../../../FormError';
import Region from '../../../Region';
import Postcode from '../../../Postcode';
import TextInput from '../../../TextInput';
import defaultClasses from './customerForm.css';
import CustomerFormOperations from './customerForm.gql';
import LoadingIndicator from '../../../LoadingIndicator';
import City from '@magento/venia-ui/lib/components/City';
import { useTheme } from '../../../App/theme';

import { Home } from 'react-feather';

const CustomerForm = props => {
    const { afterSubmit, classes: propClasses, onCancel, shippingData } = props;

    const talonProps = useCustomerForm({
        afterSubmit,
        ...CustomerFormOperations,
        onCancel,
        shippingData
    });
    const {
        errors,
        handleCancel,
        handleSubmit,
        hasDefaultShipping,
        initialValues,
        isLoading,
        isSaving,
        isUpdate,
        addressType,
        setAddressType
    } = talonProps;
    const { formatMessage } = useIntl();

    if (isLoading) {
        return (
            <LoadingIndicator>
                <FormattedMessage
                    id={'customerForm.loading'}
                    defaultMessage={'Fetching Customer Details...'}
                />
            </LoadingIndicator>
        );
    }

    const classes = mergeClasses(defaultClasses, propClasses);
    const { isDark } = useTheme();

    const emailRow = !hasDefaultShipping ? (
        <div className={classes.email}>
            <Field
                id="email"
                label={formatMessage({
                    id: 'global.email',
                    defaultMessage: 'Email'
                })}
            >
                <TextInput
                    disabled={true}
                    field="email"
                    id="email"
                    validate={isRequired}
                />
            </Field>
        </div>
    ) : null;

    const formMessageRow = !hasDefaultShipping ? (
        <div className={classes.formMessage}>
            <Message>
                <FormattedMessage
                    id={'customerForm.formMessage'}
                    defaultMessage={
                        'The shipping address you enter will be saved to your address book and set as your default for future purchases.'
                    }
                />
            </Message>
        </div>
    ) : null;

    const cancelButton = isUpdate ? (
        <Button disabled={isSaving} onClick={handleCancel} priority="low"
            style={isDark ? {
                backgroundColor: '#393939'
            } : {
                backgroundColor: '#f7f7f7'
            }}
        >
            <FormattedMessage
                id={'global.cancelButton'}
                defaultMessage={'Cancel'}
            />
        </Button>
    ) : null;

    const submitButtonText = !hasDefaultShipping
        ? formatMessage({
            id: 'global.saveAndContinueButton',
            defaultMessage: 'Save and Continue'
        })
        : isUpdate
            ? formatMessage({
                id: 'global.updateButton',
                defaultMessage: 'Update'
            })
            : formatMessage({
                id: 'global.addButton',
                defaultMessage: 'Add'
            });
    const submitButtonProps = {
        disabled: isSaving,
        priority: !hasDefaultShipping ? 'normal' : 'high',
        type: 'submit'
    };

    const defaultShippingElement = hasDefaultShipping ? (
        <div className={classes.defaultShipping}>
            <Checkbox
                disabled={!!initialValues.default_shipping}
                id="default_shipping"
                field="default_shipping"
                label={formatMessage({
                    id: 'customerForm.defaultShipping',
                    defaultMessage: 'Make this my default address'
                })}
            />
        </div>
    ) : (
        <Text type="hidden" field="default_shipping" initialValue={true} />
    );

    const address_type = [
        {
            id: 'home',
            value: 'home',
            label: 'Home',
            selected_icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10.7626 3.97443L4.76262 8.69943C4.28107 9.07866 4 9.65776 4 10.2707V19C4 20.1046 4.89543 21 6 21H18C19.1046 21 20 20.1046 20 19V10.2707C20 9.65776 19.7189 9.07866 19.2374 8.69943L13.2374 3.97443C12.5115 3.4028 11.4885 3.4028 10.7626 3.97443Z" fill="#00A86B" />
                <path d="M10 16C10 15.4477 10.4477 15 11 15H13C13.5523 15 14 15.4477 14 16V21H10V16Z" fill="#66CBA6" />
            </svg>,
            icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10.7626 3.97443L4.76262 8.69943C4.28107 9.07866 4 9.65776 4 10.2707V19C4 20.1046 4.89543 21 6 21H18C19.1046 21 20 20.1046 20 19V10.2707C20 9.65776 19.7189 9.07866 19.2374 8.69943L13.2374 3.97443C12.5115 3.4028 11.4885 3.4028 10.7626 3.97443Z" fill={isDark ? '#b8bdc0' : '#000'} />
                <path d="M10 16C10 15.4477 10.4477 15 11 15H13C13.5523 15 14 15.4477 14 16V21H10V16Z" fill={isDark ? '#d0d9d6' : '#707779'} />
            </svg>
        },
        {
            id: 'office',
            value: 'office',
            label: 'Office',
            selected_icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 19V7C9 6.44772 9.44772 6 10 6H14C14.5523 6 15 6.44772 15 7V19" stroke="#00A86B" stroke-width="3" stroke-linejoin="round" />
                <path d="M4 17V12C4 10.3431 5.34315 9 7 9H17C18.6569 9 20 10.3431 20 12V17C20 18.6569 18.6569 20 17 20H7C5.34315 20 4 18.6569 4 17Z" fill="#66CBA6" />
            </svg>,
            icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 19V7C9 6.44772 9.44772 6 10 6H14C14.5523 6 15 6.44772 15 7V19" stroke={isDark ? '#d0d9d6' : '#707779'} stroke-width="3" stroke-linejoin="round" />
                <path d="M4 17V12C4 10.3431 5.34315 9 7 9H17C18.6569 9 20 10.3431 20 12V17C20 18.6569 18.6569 20 17 20H7C5.34315 20 4 18.6569 4 17Z" fill={isDark ? '#b8bdc0' : '#000'} />
            </svg>
        },
        {
            id: 'Other',
            value: 'Other',
            label: 'Other',
            selected_icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 10C21 15.1225 16.1804 19.7095 13.595 21.8016C12.6535 22.5634 11.3464 22.5634 10.405 21.8016C7.81961 19.7095 3 15.1225 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" fill="#00A86B" />
                <path d="M12 14C14.2091 14 16 12.2091 16 10C16 7.79086 14.2091 6 12 6C9.79086 6 8 7.79086 8 10C8 12.2091 9.79086 14 12 14Z" fill="#66CBA6" />
            </svg>,
            icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 10C21 15.1225 16.1804 19.7095 13.595 21.8016C12.6535 22.5634 11.3464 22.5634 10.405 21.8016C7.81961 19.7095 3 15.1225 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" fill={isDark ? '#b8bdc0' : '#000'} />
                <path d="M12 14C14.2091 14 16 12.2091 16 10C16 7.79086 14.2091 6 12 6C9.79086 6 8 7.79086 8 10C8 12.2091 9.79086 14 12 14Z" fill={isDark ? '#d0d9d6' : '#707779'} />
            </svg>
        }
    ];
    const street1Label = formatMessage({
        id: 'global.streetAddress',
        defaultMessage: 'Direction'
    });
    const directionnoteLabel = formatMessage({
        id: 'global.directionnote',
        defaultMessage: 'Delivery Note'
    });

    console.log('addressType', addressType);

    return (
        <Fragment>
            <FormError errors={Array.from(errors.values())} />
            <Form
                className={classes.root}
                initialValues={initialValues}
                onSubmit={handleSubmit}
            >
                {formMessageRow}
                {emailRow}
                <div className={classes.addressType}>
                    <Field
                        id="address_sub_type"
                        label={formatMessage({
                            id: 'global.address_type',
                            defaultMessage: 'Address Type'
                        })}
                    >
                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'start',
                                gap: 8
                            }}
                        >
                            {address_type.map(add => (
                                <div>
                                    <div
                                        key={add.id}
                                        onClick={() => setAddressType(add.value)}
                                        style={isDark ? {
                                            display: 'flex',
                                            alignItems: 'center',
                                            flexDirection: 'column',
                                            justifyContent: 'center',
                                            background:
                                                addressType === add.value
                                                    ? '#002917'
                                                    : '#393939',
                                            padding: '24px',
                                            borderRadius: '12px',
                                            cursor: 'pointer'
                                        } : {
                                            display: 'flex',
                                            alignItems: 'center',
                                            flexDirection: 'column',
                                            justifyContent: 'center',
                                            background:
                                                addressType === add.value
                                                    ? 'rgba(0, 168, 107, 0.06)'
                                                    : '#F7F7F7',
                                            padding: '24px',
                                            borderRadius: '12px',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        {addressType === add.value ? add.selected_icon : add.icon}
                                    </div>
                                    <h6 style={{ color: addressType === add.value ? '#00A86B' : '#707779', textAlign: 'center', marginTop: 10, fontSize: 14 }}>{add.label}</h6>
                                </div>
                            ))}
                        </div>
                        {/* <RadioOption
                                field="address_type"
                                items={address_type}
                                validate={isRequired}
                            /> */}
                    </Field>
                </div>

                <div className={classes.firstname}>
                    <Field
                        id="customer_firstname"
                        label={formatMessage({
                            id: 'global.firstName',
                            defaultMessage: 'First Name'
                        })}
                    >
                        <TextInput
                            disabled={!hasDefaultShipping}
                            field="firstname"
                            id="customer_firstname"
                            validate={isRequired}
                        />
                    </Field>
                </div>
                <div className={classes.lastname}>
                    <Field
                        id="customer_lastname"
                        label={formatMessage({
                            id: 'global.lastName',
                            defaultMessage: 'Last Name'
                        })}
                    >
                        <TextInput
                            disabled={!hasDefaultShipping}
                            field="lastname"
                            id="customer_lastname"
                            validate={isRequired}
                        />
                    </Field>
                </div>
                {/* <div className={classes.country}>
                    <Country validate={isRequired} />
                </div> */}
                {/* <div className={classes.street0}>
                    <Field
                        id="customer_street0"
                        label={formatMessage({
                            id: 'global.streetAddress',
                            defaultMessage: 'Street Address'
                        })}
                    >
                        <TextInput
                            field="street[0]"
                            validate={isRequired}
                            id="customer_street0"
                        />
                    </Field>
                </div> */}
                <div className={classes.city}>
                    <City field={'nearest_city'} validate={isRequired} />
                </div>
                <div className={classes.street1}>
                    <Field id="street2" label={street1Label}>
                        <TextInput field="street[1]" validate={isRequired} />
                    </Field>
                </div>
                <div className={classes.street1}>
                    <Field id="street1" label={directionnoteLabel}>
                        <TextInput field="street[0]" />
                    </Field>
                </div>
                {/* <div className={classes.street1}>
                    <Field
                        id="customer_street1"
                        label={formatMessage({
                            id: 'global.streetAddress2',
                            defaultMessage: 'Street Address 2'
                        })}
                        optional={true}
                    >
                        <TextInput field="street[1]" id="customer_street1" />
                    </Field>
                </div> */}

                {/* <div className={classes.city}>
                    <Field
                        id="customer_city"
                        label={formatMessage({
                            id: 'global.city',
                            defaultMessage: 'City'
                        })}
                    >
                        <TextInput
                            field="city"
                            validate={isRequired}
                            id="customer_city"
                        />
                    </Field>
                </div> */}
                {/* <div className={classes.region}>
                    <Region
                        validate={isRequired}
                        fieldInput={'region[region]'}
                        fieldSelect={'region[region_id]'}
                        optionValueKey="id"
                    />
                </div> */}
                {/* <div className={classes.postcode}>
                    <Postcode validate={isRequired} />
                </div> */}
                {/* <div className={classes.telephone}>
                    <Field
                        id="customer_telephone"
                        label={formatMessage({
                            id: 'global.phoneNumber',
                            defaultMessage: 'Phone Number'
                        })}
                    >
                        <TextInput
                            field="telephone"
                            validate={isRequired}
                            id="customer_telephone"
                        />
                    </Field>
                </div> */}
                {defaultShippingElement}
                <div className={isDark ? classes.buttons_dark : classes.buttons}>
                    {cancelButton}
                    <Button {...submitButtonProps}>{submitButtonText}</Button>
                </div>
            </Form>
        </Fragment>
    );
};

export default CustomerForm;

CustomerForm.defaultProps = {
    shippingData: {
        country: {
            code: 'US'
        },
        region: {
            id: null
        }
    }
};

CustomerForm.propTypes = {
    afterSubmit: func,
    classes: shape({
        root: string,
        field: string,
        email: string,
        firstname: string,
        lastname: string,
        country: string,
        street0: string,
        street1: string,
        city: string,
        region: string,
        postcode: string,
        telephone: string,
        directionnote: string,
        buttons: string,
        formMessage: string,
        defaultShipping: string,
        address_sub_type: string
    }),
    onCancel: func,
    shippingData: shape({
        city: string,
        country: shape({
            code: string.isRequired
        }).isRequired,
        default_shipping: bool,
        email: string,
        firstname: string,
        id: number,
        address_sub_type: string,
        lastname: string,
        postcode: string,
        region: shape({
            id: number
        }),
        street: arrayOf(string),
        telephone: string
    })
};
