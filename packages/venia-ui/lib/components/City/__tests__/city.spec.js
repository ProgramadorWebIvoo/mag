import React from 'react';
import { createTestInstance } from '@magento/peregrine';
import { useCity } from '@magento/peregrine/lib/talons/City/useCity';

import City from '../city';

jest.mock('@magento/peregrine/lib/talons/City/useCity');
jest.mock('../../../classify');

const mockProps = {
    field: 'city',
    initialValue: 'US',
    label: 'City',
    validate: jest.fn()
};

test('renders a disabled dropdown while loading', () => {
    useCity.mockReturnValueOnce({
        cities: [],
        loading: true
    });

    const tree = createTestInstance(<City {...mockProps} />);

    expect(tree.toJSON()).toMatchSnapshot();
});

test('renders dropdown with city data', () => {
    useCity.mockReturnValueOnce({
        cities: [
            { label: 'United State', value: 'US' },
            { label: 'France', value: 'FR' }
        ],
        loading: false
    });

    const tree = createTestInstance(<City {...mockProps} />);

    expect(tree.toJSON()).toMatchSnapshot();
});
