import React from 'react';
import { useContactLink } from '@magento/peregrine/lib/talons/ContactPage';

const ContactLink = props => {
    const { children } = props;
    const talonProps = useContactLink();
    const { isLoading } = talonProps;

    // if (!isEnabled && !isLoading) {
    //     return null;
    // }

    if (isLoading) {
        return null;
    }

    return children;
};

export default ContactLink;
