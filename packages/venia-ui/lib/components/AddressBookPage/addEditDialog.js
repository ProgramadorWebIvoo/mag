/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useEffect, useState } from 'react';
import { bool, func, object, shape, string } from 'prop-types';
import { useIntl } from 'react-intl';

import { mergeClasses } from '@magento/venia-ui/lib/classify';
import { isRequired } from '@magento/venia-ui/lib/util/formValidators';

import Checkbox from '@magento/venia-ui/lib/components/Checkbox';
//import Country from '@magento/venia-ui/lib/components/Country';
import City from '@magento/venia-ui/lib/components/City';
import RadioOption from '@magento/venia-ui/lib/components/RadioGroup';
import Dialog from '@magento/venia-ui/lib/components/Dialog';
import Field from '@magento/venia-ui/lib/components/Field';
import FormError from '@magento/venia-ui/lib/components/FormError';
//import Postcode from '@magento/venia-ui/lib/components/Postcode';
//import Region from '@magento/venia-ui/lib/components/Region';
//import City from '@magento/venia-ui/lib/components/City';
import TextInput from '@magento/venia-ui/lib/components/TextInput';
import defaultClasses from './addEditDialog.css';
import Select from '../Select/select';
import { Home } from 'react-feather';
import { useTheme } from '../App/theme';

const AddEditDialog = props => {
    const {
        formErrors,
        formProps,
        isBusy,
        isEditMode,
        isOpen,
        onCancel,
        onConfirm,
        addressType,
        setAddressType
    } = props;

    const { formatMessage } = useIntl();

    const classes = mergeClasses(defaultClasses, props.classes);
    const { isDark } = useTheme();

    let formatTitleArgs;
    if (isEditMode) {
        formatTitleArgs = {
            id: 'addressBookPage.editDialogTitle',
            defaultMessage: 'Edit Address'
        };
    } else {
        formatTitleArgs = {
            id: 'addressBookPage.addDialogTitle',
            defaultMessage: 'New Address'
        };
    }
    const title = formatMessage(formatTitleArgs);

    const firstNameLabel = formatMessage({
        id: 'global.firstName',
        defaultMessage: 'First Name'
    });
    const addressTypeLabel = formatMessage({
        id: 'global.address_type',
        defaultMessage: 'Address Type'
    });
    // const middleNameLabel = formatMessage({
    //     id: 'global.middleName',
    //     defaultMessage: 'Middle Name'
    // });
    const lastNameLabel = formatMessage({
        id: 'global.lastName',
        defaultMessage: 'Last Name'
    });
    const street1Label = formatMessage({
        id: 'global.streetAddress',
        defaultMessage: 'Direction'
    });
    // const street2Label = formatMessage({
    //     id: 'global.streetAddress2',
    //     defaultMessage: 'Street Address 2'
    // });
    // const cityLabel = formatMessage({
    //     id: 'global.city',
    //     defaultMessage: 'City'
    // });
    // const telephoneLabel = formatMessage({
    //     id: 'global.phoneNumber',
    //     defaultMessage: 'Phone Number'
    // });
    const defaultAddressCheckLabel = formatMessage({
        id: 'addressBookPage.makeDefaultAddress',
        defaultMessage: 'Make this my default address'
    });
    // const directionLabel = formatMessage({
    //     id: 'global.direction',
    //     defaultMessage: 'Direction'
    // });
    const directionnoteLabel = formatMessage({
        id: 'global.directionnote',
        defaultMessage: 'Delivery Note'
    });

    // function onChangeValueofcity(event) {
    //     const city_type = (event.target.value);
    //     console.log(city_type)

    // }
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

    return (
        <Dialog
            confirmTranslationId={'global.save'}
            confirmText="Save"
            formProps={formProps}
            isOpen={isOpen}
            onCancel={onCancel}
            onConfirm={onConfirm}
            shouldDisableAllButtons={isBusy}
            title={title}
        >
            <FormError
                classes={{ root: classes.errorContainer }}
                errors={Array.from(formErrors.values())}
            />
            <div className={classes.root}>
                <div className={classes.addressType}>
                    <Field id="address_sub_type" label={addressTypeLabel}>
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
                            field="address_sub_type"
                            items={address_type}
                            validate={isRequired}
                        /> */}
                    </Field>
                </div>
                <div className={classes.editCustomerName}>
                    <Field
                        id="firstname"
                        className={classes.firstname}
                        label={firstNameLabel}
                    >
                        <TextInput field="firstname" validate={isRequired} />
                    </Field>
                    {/* <div className={classes.middlename}>
                    <Field
                        id="middlename"
                        label={middleNameLabel}
                        optional={true}
                    >
                        <TextInput field="middlename" />
                    </Field>
                </div> */}
                    <Field
                        id="lastname"
                        className={classes.lastname}
                        label={lastNameLabel}
                    >
                        <TextInput field="lastname" validate={isRequired} />
                    </Field>
                </div>
                <div className={classes.editCustomerCity}>
                    <City
                        field={'nearest_city'}
                        validate={isRequired}
                        className={classes.city}
                    />

                    {/* <div className={classes.country}>
                    <Country field={'country_code'} validate={isRequired} />
                </div> */}
                    {/* <div className={classes.street1}>
                    <Field id="street1" label={street1Label}>
                        <TextInput field="street[0]" validate={isRequired} />
                    </Field>
                </div> */}
                    {/* <div className={classes.street2}>
                    <Field id="street2" label={street2Label} optional={true}>
                        <TextInput field="street[1]" />
                    </Field>
                </div> */}
                    {/* <div className={classes.city}>
                    <Field id="city" label={cityLabel}>
                        <TextInput field="city" validate={isRequired} />
                    </Field>
                </div> */}
                    {/* <div className={classes.region}>
                    <Region
                        countryCodeField={'country_code'}
                        fieldInput={'region[region]'}
                        fieldSelect={'region[region_id]'}
                        optionValueKey="id"
                        validate={isRequired}
                    />
                </div> */}
                    {/* <div className={classes.city}>
                    <City
                        countryCodeField={'country_code'}
                        fieldInput={'city[city]'}
                        fieldSelect={'city[city_id]'}
                        optionValueKey="id"
                        validate={isRequired}
                    />
                </div> */}
                    {/* <div onChange={onChangeValueofcity} className={classes.city}>
                    <Field label={cityLabel} >
                        <select field="city" validate={isRequired} id="city" >
                            <option hidden>Select city</option>
                            <option value="Caracas">Caracas</option>
                            <option value="Valencia">Valencia </option>
                            <option value="San Cristobal">San Cristobal</option>
                            <option value="Barinas">Barinas</option>
                            <option value="Acarigua">Acarigua</option>
                        </select>

                    </Field>
                    <Field label={cityLabel} >
                        <Select field={skillsinformation}  validate={isRequired} />
                    </Field>
                </div> */}

                    <Field
                        id="street2"
                        label={street1Label}
                        className={classes.street1}
                    >
                        <TextInput field="street[1]" validate={isRequired} />
                    </Field>
                </div>

                <div className={classes.directionnote}>
                    <Field id="street1" label={directionnoteLabel}>
                        <TextInput field="street[0]" />
                    </Field>
                </div>

                {/* <div className={classes.postcode}>
                    <Postcode validate={isRequired} />
                </div> */}
                {/* <div className={classes.telephone}>
                    <Field id="telephone" label={telephoneLabel}>
                        <TextInput field="telephone" validate={isRequired} />
                    </Field>
                </div> */}
                <div className={classes.default_address_check}>
                    <Checkbox
                        field="default_shipping"
                        label={defaultAddressCheckLabel}
                    />
                </div>
            </div>
        </Dialog>
    );
};

export default AddEditDialog;

AddEditDialog.propTypes = {
    classes: shape({
        root: string,
        city: string,
        // country: string,
        default_address_check: string,
        errorContainer: string,
        firstname: string,
        lastname: string,
        // middlename: string,
        // postcode: string,
        // region: string,
        street1: string,
        address_sub_type: string,
        // street2: string,
        telephone: string,
        direction: string,
        directionnote: string,
        name: string
    }),
    formErrors: object,
    isEditMode: bool,
    isOpen: bool,
    onCancel: func,
    onConfirm: func
};
