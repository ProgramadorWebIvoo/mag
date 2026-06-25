import { gql } from '@apollo/client';

export const CustomerCityFragment = gql`
    fragment CustomerCityFragment on CityList {
      name
    }
`;
