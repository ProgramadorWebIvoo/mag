import React from 'react';
import { useIntl } from 'react-intl';
import { func, shape, string } from 'prop-types';
import { useCity } from '@magento/peregrine/lib/talons/City/useCity';

import { mergeClasses } from '../../classify';
import Field from '../Field';
import Select from '../Select';
import defaultClasses from './city.css';
import { GET_CITIES_QUERY } from './city.gql';

const City = props => {
    const talonProps = useCity({
        queries: {
            getCitiesQuery: GET_CITIES_QUERY
        }
    });
    const { cities, loading } = talonProps;
    const {
        classes: propClasses,
        field,
        label,
        translationId,
        ...inputProps
    } = props;
    const { formatMessage } = useIntl();

    const classes = mergeClasses(defaultClasses, propClasses);
    const selectProps = {
        classes,
        disabled: loading,
        field,
        items: cities,
        ...inputProps
    };

    return (
        <Field
            id={classes.root}
            label={formatMessage({ id: translationId, defaultMessage: label })}
            classes={{ root: classes.root }}
        >
            <Select {...selectProps} id={classes.root} />
        </Field>
    );
};

export default City;

City.defaultProps = {
    field: 'nearest_city',
    label: 'City',
    translationId: 'city.label'
};

City.propTypes = {
    classes: shape({
        root: string
    }),
    field: string,
    label: string,
    translationId: string,
    validate: func,
    initialValue: string
};
