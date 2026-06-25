import { gql } from '@apollo/client';

export const GET_CITIES_QUERY = gql`
    query GetCities {
        nearestCityList {
            name        
        }
    }    
`;
