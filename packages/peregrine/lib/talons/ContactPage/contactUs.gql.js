import { gql } from '@apollo/client';

export const SUBMIT_CONTACT_FORM = gql`
    mutation SubmitContactForm(
        $name: String
        $email: String
        $message: String
        $subject: String
    ) {
        contactForm(
            contact: {
                name: $name
                email: $email
                message: $message
                subject: $subject
            }
        ) {
            message
        }
    }
`;

export const GET_STORE_CONFIG_DATA = gql`
    query GetStoreConfigForContactUs {
        # eslint-disable-next-line @graphql-eslint/require-id-when-available
        storeConfig {
            store_code
            contact_enabled
        }
    }
`;

export const GET_CONTACT_PAGE_CMS_BLOCKS = gql`
    query GetContactPageCmsBlocks($cmsBlockIdentifiers: [String]) {
        cmsBlocks(identifiers: $cmsBlockIdentifiers) {
            items {
                content
                identifier
            }
        }
    }
`;

export default {
    contactMutation: SUBMIT_CONTACT_FORM,
    getStoreConfigQuery: GET_STORE_CONFIG_DATA,
    getContactPageCmsBlocksQuery: GET_CONTACT_PAGE_CMS_BLOCKS
};
