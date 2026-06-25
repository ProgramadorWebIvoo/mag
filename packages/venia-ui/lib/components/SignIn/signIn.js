/* eslint-disable react-hooks/rules-of-hooks */
import React, { useEffect } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import { func, shape, string } from 'prop-types';
import { Form } from 'informed';
import { useSignIn } from '@magento/peregrine/lib/talons/SignIn/useSignIn';
import { useMutation, gql } from '@apollo/client';
import { mergeClasses } from '../../classify';
import { isRequired } from '../../util/formValidators';
import Button from '../Button';
import Field from '../Field';
import LoadingIndicator from '../LoadingIndicator';
import TextInput from '../TextInput';
import defaultClasses from './signIn.css';
import { GET_CART_DETAILS_QUERY } from './signIn.gql';
import LinkButton from '../LinkButton';
import Password from '../Password';
import FormError from '../FormError/formError';
import { GoogleLogin } from 'react-google-login';
import FacebookLogin from 'react-facebook-login';
import { useTheme } from '../App/theme';

const SignIn = props => {
    const classes = mergeClasses(defaultClasses, props.classes);
    const { setDefaultUsername, showCreateAccount, showForgotPassword } = props;

    const { isDark } = useTheme();

    const { formatMessage } = useIntl();
    const talonProps = useSignIn({
        getCartDetailsQuery: GET_CART_DETAILS_QUERY,
        setDefaultUsername,
        showCreateAccount,
        showForgotPassword
    });

    const {
        errors,
        handleCreateAccount,
        handleForgotPassword,
        handleSubmit,
        isBusy,
        setFormApi,
        socialLogin
    } = talonProps;

    const componentClicked = () => {
        // alert("Facebook click");
    };

    if (isBusy) {
        return (
            <div className={classes.modal_active}>
                <LoadingIndicator>
                    <FormattedMessage
                        id={'signIn.loadingText'}
                        defaultMessage={'Signing In'}
                    />
                </LoadingIndicator>
            </div>
        );
    }

    const forgotPasswordClasses = {
        root: classes.forgotPasswordButton
    };

    const responseGoogle = response => {
        console.log('response Google', response);
        console.log('response    >>>>', response.accessToken, response.tokenId);
        if (response) {
            socialLogin({
                variables: {
                    type: 'Google',
                    access_token: response.accessToken.toString(),
                    auth_code: response.tokenId.toString(),
                    refresh_token: '',
                    id_token: '',
                    fullname: response.profileObj.name,
                    fcmToken: '',
                    device_id: '',
                    latitude: '',
                    longitude: ''
                }
            });
        }
    };

    const responseFacebook = response => {
        // alert(response)
        console.log('FB: ', response);
        if (response) {
            socialLogin({
                variables: {
                    type: 'Facebook',
                    access_token: response.accessToken.toString(),
                    auth_code: '',
                    refresh_token: '',
                    id_token: '',
                    fullname: response.name,
                    fcmToken: '',
                    device_id: '',
                    latitude: '',
                    longitude: ''
                }
            });
        }
    };

    return (
        <div className={classes.root}>
            <h2 className='title'>
                <FormattedMessage
                    id={'signIn.titleText'}
                    defaultMessage={'Sign-in to Your Account'}
                />
            </h2>
            <div className='facebook-container'>
                <FacebookLogin
                    appId="517872056805502"
                    autoLoad={false}
                    fields="name,email,picture"
                    onClick={componentClicked}
                    callback={responseFacebook}
                    onFailure={res => console.log('res', res)}
                />
            </div>
            <div className='google-container'>
                <GoogleLogin
                    clientId="393027277394-h3qsb0jdr2di7er3h07c9auq6lfmi6b5.apps.googleusercontent.com"
                    buttonText="Login"
                    onSuccess={responseGoogle}
                    onFailure={failure => {
                        console.log('google failure', failure);
                    }}
                    cookiePolicy={'single_host_origin'}
                    render={renderProps => (
                        <button className={isDark ? classes.google_btn_dark : classes.google_btn} onClick={renderProps.onClick} disabled={renderProps.disabled}>LOGIN WITH GOOGLE</button>
                    )}
                />
            </div>
            <FormError errors={Array.from(errors.values())} />
            <Form
                getApi={setFormApi}
                className={classes.form}
                onSubmit={handleSubmit}
            >
                <Field
                    label={formatMessage({
                        id: 'signIn.emailAddressText',
                        defaultMessage: 'Email address'
                    })}
                >
                    <TextInput
                        autoComplete="email"
                        field="email"
                        validate={isRequired}
                    />
                </Field>
                <Password
                    fieldName="password"
                    label={formatMessage({
                        id: 'signIn.passwordText',
                        defaultMessage: 'Password'
                    })}
                    validate={isRequired}
                    autoComplete="current-password"
                    isToggleButtonHidden={false}
                />
                <div className={classes.forgotPasswordButtonContainer}>
                    <LinkButton
                        classes={forgotPasswordClasses}
                        type="button"
                        onClick={handleForgotPassword}
                    >
                        <FormattedMessage
                            id={'signIn.forgotPasswordText'}
                            defaultMessage={'Forgot Password?'}
                        />
                    </LinkButton>
                </div>
                <div className={classes.buttonsContainer}>
                    <Button priority="high" type="submit">
                        <FormattedMessage
                            id={'signIn.signInText'}
                            defaultMessage={'Sign In'}
                        />
                    </Button>
                    { showCreateAccount && <Button
                        priority="normal"
                        type="button"
                        onClick={handleCreateAccount}
                    >
                        <FormattedMessage
                            id={'signIn.createAccountText'}
                            defaultMessage={'Create an Account'}
                        />
                    </Button> }
                </div>
            </Form>
        </div>
    );
};

export default SignIn;
SignIn.propTypes = {
    classes: shape({
        buttonsContainer: string,
        form: string,
        forgotPasswordButton: string,
        forgotPasswordButtonContainer: string,
        root: string,
        title: string
    }),
    setDefaultUsername: func,
    showCreateAccount: func,
    showForgotPassword: func
};
SignIn.defaultProps = {
    setDefaultUsername: () => { },
    //showCreateAccount: () => { },
    showForgotPassword: () => { }
};
