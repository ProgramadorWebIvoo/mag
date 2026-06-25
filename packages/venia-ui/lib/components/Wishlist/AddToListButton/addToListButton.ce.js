import React, { useRef } from 'react';
import { element, func, shape, string } from 'prop-types';
import { Heart } from 'react-feather';
import { useAddToListButton } from '@magento/peregrine/lib/talons/Wishlist/AddToListButton/useAddToListButton';

import { useButton } from 'react-aria';

//import { useStyle } from '../../../classify';
import { mergeClasses } from '../../../classify';
import Icon from '../../Icon';
import defaultClasses from './addToListButton.module.css';
import { useCommonToasts } from './useCommonToasts';

import { useUserContext } from '../../../../../peregrine/lib/context/user';
//packages\peregrine\lib\context\user.js
// const HeartIcon = <Icon size={20} src={Heart} />;

// const HeartIcon = ({ isSelected = false }) => (

// <svg width="20" height="18" viewBox="0 0 20 18" fill={isSelected://www.w3.org/2000/svg" >
//     <path d="M7.17722 2.44591L8 3.63697L8.82277 2.44591C9.41978 1.58169 10.4505 1 11.6364.44942 13.967 8.26489 12.6172 9.68683C11.2608 11.1156 9.63411 12.0907 8.59939 12.6206C8.21769 12.8161 7.78231 12.8161 7.40061 12.6206C6.68683C2.03299 8.26489 1 6.44942 1 4.2C1 2.46837 2.46958 1 4.36364 1C5.54951 1 6.58022 1.58169 7.17722 2.44591Z" stroke={isSelected="2" />
// </svg>
//);
const HeartIcon = () => (
    <svg width="16" height="14" viewBox="0 0 16 14" xmlns="http://www.w3.org/2000/svg" >
        <path d="M7.17722 2.44591L8 3.63697L8.82277 2.44591C9.41978 1.58169 10.4505 1 11.6364 1C13.5304 1 15 2.46837 15 4.2C15 6.44942 13.967 8.26489 12.6172 9.68683C11.2608 11.1156 9.63411 12.0907 8.59939 12.6206C8.21769 12.8161 7.78231 12.8161 7.40061 12.6206C6.36589 12.0907 4.73918 11.1156 3.38282 9.68683C2.03299 8.26489 1 6.44942 1 4.2C1 2.46837 2.46958 1 4.36364 1C5.54951 1 6.58022 1.58169 7.17722 2.44591Z" stroke-width="2" />
    </svg>
);


const AddToListButton = props => {
    const talonProps = useAddToListButton(props);
    const buttonRef = useRef();
    const [{ isSignedIn }] = useUserContext();
    const {
        buttonProps,
        buttonText,
        errorToastProps,
        isSelected,
        loginToastProps,
        successToastProps
    } = talonProps;

    useCommonToasts({ errorToastProps, loginToastProps, successToastProps });
    const { buttonProps: ariaButtonProps } = useButton(buttonProps, buttonRef);

    const classes = mergeClasses(defaultClasses, props.classes);
    const buttonClass =
        isSelected && isSignedIn ? classes.root_selected : classes.root_notselected;


    return (
        <button ref={buttonRef} className={buttonClass} {...ariaButtonProps}>
            <HeartIcon isSelected={isSelected} /> {buttonText}
            {/* {props.icon}  */}
        </button>
    );
};

export default AddToListButton;

AddToListButton.defaultProps = {
    icon: <Icon size={20} src={HeartIcon} />
};

AddToListButton.propTypes = {
    afterAdd: func,
    beforeAdd: func,
    classes: shape({
        root: string,
        root_selected: string
    }),
    icon: element
};
