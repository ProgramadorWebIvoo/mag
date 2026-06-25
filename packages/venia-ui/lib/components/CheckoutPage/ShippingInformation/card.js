import React from 'react';
import { arrayOf, shape, string } from 'prop-types';

import { mergeClasses } from '../../../classify';
import defaultClasses from './card.css';

const Card = props => {
    const { classes: propClasses, shippingData } = props;
    const {
        city,
        country: { label: country },
        email,
        firstname,
        lastname,
        postcode,
        region: { label: region },
        street,
        telephone,
        nearest_city,
        address_type,
    } = shippingData;

    const streetRows = street.map((row, index) => {
        return <span key={index}>{row}</span>;
    });

    const classes = mergeClasses(defaultClasses, propClasses);

    const nameString = `${firstname} ${lastname}`;
    //const additionalAddressString = `${city}, ${region} ${postcode} ${country}`;
    const additionalAddressString = `${nearest_city}`;

    return (
        <div className={classes.root}>
            <span>{email}</span>
            <span>{nameString}</span>
            {/* <span>{telephone}</span> */}
            <span>{address_type}</span>
            <div className={classes.address}>
                {streetRows[1]}
                <span>{additionalAddressString}</span>
                {streetRows[0]}
            </div>
        </div>
    );
};

export default Card;

Card.propTypes = {
    classes: shape({
        root: string,
        address: string,
        area: string
    }),
    shippingData: shape({
        city: string.isRequired,
        country: shape({
            label: string
        }).isRequired,
        email: string.isRequired,
        firstname: string.isRequired,
        lastname: string.isRequired,
        postcode: string,
        region: shape({
            label: string
        }).isRequired,
        street: arrayOf(string).isRequired,
        telephone: string
    }).isRequired
};

