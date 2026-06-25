import { useQuery } from '@apollo/client';

import mergeOperations from '../../util/shallowMerge';

import DEFAULT_OPERATIONS from './categoryListWithIcon.gql';

/**
 * Returns props necessary to render a CategoryList component.
 *
 * @param {object} props
 * @param {object} props.query - category data
 * @param {string} props.id - category id
 * @return {{ childCategories: array, error: object }}
 */
export const useCategoryListWithIcon = props => {
    const { id } = props;
    console.log('props', props);
    const operations = mergeOperations(DEFAULT_OPERATIONS, props.operations);
    const { getCategoryListWithIconQuery } = operations;

    const { loading, error, data } = useQuery(getCategoryListWithIconQuery, {
        fetchPolicy: 'cache-and-network',
        nextFetchPolicy: 'cache-first',
        skip: !id,
        variables: {
            Id: id
        }
    });
    // console.log('dataforicon', data.categoryList[0].children);
    return {
        childCategories:
            (data && data.categoryList[0] && data.categoryList[0].children) ||
            null,
        error,
        loading
    };
};
