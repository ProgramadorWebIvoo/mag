import { gql } from '@apollo/client';


export const GET_DELIVERY_DATE_INFORMATION = gql`
    query GetDeliveryDateInformation {
        deliveryTime {
            date
            slots {
                from
                to
            }
        }
    }
`;



export default {

    queries: {
        getDeliveryInformationQuery: GET_DELIVERY_DATE_INFORMATION
    }
};
