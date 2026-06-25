/* eslint-disable react-hooks/rules-of-hooks */
import React, { Fragment, useEffect, useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { shape, string } from 'prop-types';
import { useMutation, gql, useLazyQuery } from '@apollo/client';
import { mergeClasses } from '../../classify';
import Field from '../Field';
import LinkButton from '../LinkButton';
import Image from '../Image';
import Password from '../Password';
import TextInput from '../TextInput';
import noimage1 from '../../components/Imagess/noimage.png';

import {
    isRequired,
    hasLengthAtLeast,
    validatePassword,
    isNotEqualToField
} from '../../util/formValidators';
import combine from '../../util/combineValidators';
import defaultClasses from './editForm.css';

export const updateProfileImage = () => {
    return useMutation(gql`
        mutation($img: String!) {
            updateProfileImage(img: $img) {
                img
                uploaded
            }
        }
    `);
};

export const getCustomerProfileImage = gql`
    query {
        getCustomerProfileImage {
            img
        }
    }
`;

const EditForm = props => {
    const {
        classes: propClasses,
        handleChangePassword,
        shouldShowNewPassword
    } = props;
    const [image, setImage] = useState(noimage1);
    const { formatMessage } = useIntl();

    const [
        getCustomerProfileImageAPI,
        { loading: ProimgLoading, error: ProimgErr, data: ProimgData }
    ] = useLazyQuery(getCustomerProfileImage, { fetchPolicy: 'no-cache' });
    const [
        updateProfileImageAPI,
        { loading: imgLoading, error: imgErr, data: imgData }
    ] = updateProfileImage();

    useEffect(() => {
        getCustomerProfileImageAPI();
    }, [getCustomerProfileImageAPI]);

    useEffect(() => {
        if (
            ProimgData &&
            ProimgData.getCustomerProfileImage &&
            ProimgData.getCustomerProfileImage.img
        ) {
            setImage(ProimgData.getCustomerProfileImage.img);
        }
    }, [ProimgData]);

    useEffect(() => {
        if (
            imgData &&
            imgData.updateProfileImage &&
            imgData.updateProfileImage.uploaded
        ) {
            setImage(imgData.updateProfileImage.img);
        }
    }, [imgData]);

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

    const maybeChangePasswordButton = !shouldShowNewPassword ? (
        <div className={classes.changePasswordButtonContainer}>
            <LinkButton
                classes={classes.changePasswordButton}
                type="button"
                onClick={handleChangePassword}
            >
                <FormattedMessage
                    id={'global.changePassword'}
                    defaultMessage={'Change Password'}
                />
            </LinkButton>
        </div>
    ) : null;

    const passwordLabel = shouldShowNewPassword
        ? formatMessage({
            id: 'global.currentPassword',
            defaultMessage: 'Current Password'
        })
        : formatMessage({
            id: 'global.password',
            defaultMessage: 'Password'
        });

    const onLoad = fileString => {
        console.log('fileString', fileString);
        updateProfileImageAPI({
            variables: {
                img: fileString
            }
        });
    };

    const getbase64 = f1 => {
        const reader = new FileReader();
        reader.readAsDataURL(f1);
        reader.onload = () => {
            onLoad(reader.result);
        };
    };

    const [error, setError] = useState();

    const onImageChange = event => {
        if (event.target.files && event.target.files[0]) {
            // setImage(URL.createObjectURL(event.target.files[0]));
            if (
                event.target.files[0].type === 'image/png' ||
                event.target.files[0].type === 'image/jpeg' ||
                event.target.files[0].type === 'image/jpg'
            ) {
                getbase64(event.target.files[0]);
                setError();
            } else {
                setError('Introduce un tipo de imagen válido');
            }
        }
    };

    return (
        <Fragment>
            <div className={classes.imageprofile}>
                <center>
                    <div className={classes.profileImage}>
                        <Image
                            alt={'img'}
                            resource={image}
                            style={{
                                width: '80px',
                                height: '80px',
                                borderRadius: '50%',
                                objectFit: 'cover'
                            }}
                        />
                    </div>
                    <div className={classes.editIco} />
                    <input
                        className={classes.uploadFileType}
                        type="file"
                        accept="image/jpeg, image/png, image/jpg"
                        onChange={onImageChange}
                    />
                </center>
                {error && <p className={classes.errorText}>{error}</p>}
                {/* <center /> */}
            </div>
            <br />
            <div className={classes.root}>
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
                <div className={classes.lastname}>
                    <Field
                        id="lastname"
                        label={formatMessage({
                            id: 'global.lastName',
                            defaultMessage: 'Last Name'
                        })}
                    >
                        <TextInput field="lastname" validate={isRequired} />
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
                        <TextInput
                            field="email"
                            validate={isRequired}
                            disabled
                        />
                    </Field>
                </div>
                <div className={classes.phone_pincode}>
                    <Field
                        id="phone_pincode"
                        label={formatMessage({
                            id: 'global.phonePincode',
                            defaultMessage: 'Code'
                        })}
                    >
                        <TextInput
                            field="phone_pincode"
                            validate={isRequired}
                        />
                    </Field>
                </div>
                <div className={classes.phone}>
                    <Field
                        id="phone"
                        label={formatMessage({
                            id: 'global.phoneNumber',
                            defaultMessage: 'Phone'
                        })}
                    >
                        <TextInput field="phone" validate={isRequired} />
                    </Field>
                </div>
                <div className={classes.citizen_id}>
                    <Field
                        id="citizen_id"
                        label={formatMessage({
                            id: 'global.citizen_id',
                            defaultMessage: 'Citizen ID'
                        })}
                    >
                        <TextInput field="citizen_id" validate={isRequired} />
                    </Field>
                </div>
                <div className={classes.password}>
                    <Password
                        fieldName="password"
                        label={passwordLabel}
                        validate={isRequired}
                        autoComplete="current-password"
                        isToggleButtonHidden={false}
                    />
                </div>
                {maybeNewPasswordField}
            </div>
            {maybeChangePasswordButton}
        </Fragment>
    );
};

export default EditForm;

EditForm.propTypes = {
    classes: shape({
        changePasswordButton: string,
        changePasswordButtonContainer: string,
        root: string,
        field: string,
        email: string,
        firstname: string,
        lastname: string,
        buttons: string,
        passwordLabel: string,
        password: string,
        newPassword: string,
        phone: string
    })
};
