import React from 'react';
import { FormattedMessage } from 'react-intl';
import { arrayOf, bool, func, shape, string } from 'prop-types';
import { Trash2 as TrashIcon, Edit2 as EditIcon } from 'react-feather';

import { mergeClasses } from '@magento/venia-ui/lib/classify';
import Button from '@magento/venia-ui/lib/components/Button';
import Icon from '@magento/venia-ui/lib/components/Icon';
import defaultClasses from './addressCard.css';
import LinkButton from '../LinkButton';
import { useTheme } from '../App/theme';

const AddressCard = props => {
    const {
        address,
        classes: propClasses,
        countryName,
        isConfirmingDelete,
        isDeletingCustomerAddress,
        onCancelDelete,
        onConfirmDelete,
        onEdit,
        onDelete
    } = props;

    const {

        //country_code,

        firstname,
        //middlename = '',
        lastname,
        postcode,
        // region: { region },
        street,
        city,
        nearest_city,
        address_type,
        default_shipping
        // telephone
    } = address;
    const classes = mergeClasses(defaultClasses, propClasses);
    const { isDark } = useTheme();
    const confirmDeleteButtonClasses = {
        root_normalPriorityNegative: classes.confirmDeleteButton
    };
    const cancelDeleteButtonClasses = {
        root_lowPriority: classes.cancelDeleteButton
    };

    // const streetRows = street.map((row, index) => {
    //     return (
    //         <span className={classes.streetRow} key={index}>
    //             {row}
    //         </span>
    //     );
    // });

    // const deliveryNotes = street.map((row, index) => {
    //     if(index == 0){
    //         return (

    //             <span className={classes.streetRow} key={index}>
    //                 {row}
    //             </span>
    //         );
    //     }

    // });

    console.log("street: ", street);
    const deliveryNotes = street.map((row, index) => {

        return (

            <span className={classes.streetRow} key={index}>
                {row}
            </span>
        );


    });
    console.log("deliveryNotes :", deliveryNotes);

    const addressLine = street.map((row, index) => {
        if (index == 1) {
            return (

                <span className={classes.streetRow} key={index}>
                    {row}
                </span>
            );
        }

    });

    const defaultBadge = default_shipping ? (
        <span className={classes.defaultBadge}>
            <FormattedMessage
                id={'addressCard.defaultText'}
                defaultMessage={'Default'}
            />
        </span>
    ) : null;

    //const nameString = [firstname, middlename, lastname]
    const nameString = [firstname, lastname]
        .filter(name => !!name)
        .join(' ');
    //const additionalAddressString = `${city}, ${region} ${postcode}`;
    const additionalAddressString = `${nearest_city}`;

    const deleteButtonElement = !default_shipping ? (
        <LinkButton classes={{ root: classes.deleteButton }} onClick={onDelete}>
            <Icon classes={{ icon: null }} size={16} src={TrashIcon} />
            <span className={classes.actionLabel}>
                <FormattedMessage
                    id="addressBookPage.deleteAddress"
                    defaultMessage="Delete"
                />
            </span>
        </LinkButton>
    ) : null;

    const maybeConfirmingDeleteOverlay = isConfirmingDelete ? (
        <div className={isDark ? classes.confirmDeleteContainer_dark : classes.confirmDeleteContainer}>
            <Button
                classes={confirmDeleteButtonClasses}
                disabled={isDeletingCustomerAddress}
                priority="normal"
                type="button"
                negative={true}
                onClick={onConfirmDelete}
            >
                <FormattedMessage
                    id={'global.deleteButton'}
                    defaultMessage={'Delete'}
                />
            </Button>
            <Button
                classes={cancelDeleteButtonClasses}
                disabled={isDeletingCustomerAddress}
                priority="low"
                type="button"
                onClick={onCancelDelete}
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
        </div>
    ) : null;

    return (
        <div className={classes.root}>
            <div className={classes.contentContainer}>
                {defaultBadge}
                <span className={classes.name}>{nameString}</span>
                {/* {addressLine} */}
                <span className={classes.streetRow} key="1">
                    {street[1]}
                </span>
                <span className={classes.additionalAddress}>
                    {additionalAddressString}
                </span>
                <span className={classes.addressType}>
                    {address_type}
                </span>
                {/* <span className={classes.country}>
                    {countryName || country_code}
                </span> */}
                {/* {deliveryNotes} */}

                <span className={classes.streetRow} key="0">
                    {street[0]}
                </span>
                {/* <span className={classes.telephone}>
                    <FormattedMessage
                        id="addressBookPage.telephone"
                        values={{ telephone }}
                    />
                </span> */}
            </div>
            <div className={classes.actionContainer}>
                <LinkButton
                    classes={{ root: classes.editButton }}
                    onClick={onEdit}
                >
                    <Icon classes={{ icon: null }} size={16} src={EditIcon} />
                    <span className={classes.actionLabel}>
                        <FormattedMessage
                            id="addressBookPage.editAddress"
                            defaultMessage="Edit"
                        />
                    </span>
                </LinkButton>
                {deleteButtonElement}
                {maybeConfirmingDeleteOverlay}
            </div>
        </div>
    );
};

export default AddressCard;

AddressCard.propTypes = {
    address: shape({
        city: string,
        //  country_code: string,
        default_shipping: bool,
        firstname: string,
        lastname: string,
        postcode: string,
        // region: shape({
        //     region_code: string,
        //     region: string
        // }),
        street: arrayOf(string),
        telephone: string,
        address_sub_type: string
    }).isRequired,
    nearestCityList: shape({
        nearest_city: arrayOf(string),
    }).isRequired,
    classes: shape({
        actionContainer: string,
        actionLabel: string,
        additionalAddress: string,
        contentContainer: string,
        country: string,
        defaultBadge: string,
        defaultCard: string,
        deleteButton: string,
        editButton: string,
        flash: string,
        linkButton: string,
        name: string,
        root: string,
        root_updated: string,
        streetRow: string,
        telephone: string
    }),
    countryName: string,
    isConfirmingDelete: bool,
    isDeletingCustomerAddress: bool,
    onCancelDelete: func,
    onConfirmDelete: func,
    onDelete: func,
    onEdit: func
};
