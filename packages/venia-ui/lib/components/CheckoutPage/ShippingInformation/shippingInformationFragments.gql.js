import { gql } from '@apollo/client';

export const ShippingInformationFragment = gql`
    fragment ShippingInformationFragment on Cart {
        id
        email
        shipping_addresses {
            city
            country {
                code
                label
            }
            firstname
            lastname
            postcode
            region {
                code
                label
            }
            street
            telephone
            nearest_city
            address_type
        }
    }
`;
export const CustomerCityFragment = gql`
    fragment CustomerCityFragment on CityList {
      name
    }
`;