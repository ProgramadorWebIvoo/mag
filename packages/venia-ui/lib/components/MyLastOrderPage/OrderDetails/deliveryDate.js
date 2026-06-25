import React from 'react';
import { arrayOf, shape, string } from 'prop-types';
import { FormattedMessage } from 'react-intl';

import { mergeClasses } from '@magento/venia-ui/lib/classify';

import defaultClasses from './shippingMethod.css';

const DeliveryDate = props => {
    const { data, classes: propsClasses } = props;
    const { delivery_time, delivery_date } = data;
    const classes = mergeClasses(defaultClasses, propsClasses);
    
    const formattedDeliveryDateYear = new Date(delivery_date).toLocaleDateString(
        undefined,
        {
            year: 'numeric'
            
        }
    );
    const formattedDeliveryDateMonth = new Date(delivery_date).toLocaleDateString(
        undefined,
        {
            month: 'short'
            
        }
    );
    const formattedDeliveryDateDate = new Date(delivery_date).toLocaleDateString(
        undefined,
        {
            day: 'numeric'
            
        }
    );
    return (
        <div className={classes.root}>
            <div className={classes.heading}>
                <FormattedMessage
                    id={'orderRow.deliveryDateText'}
                    defaultMessage={'Delivery Date'}
                />
            </div>
            <div className={classes.method}>{formattedDeliveryDateMonth} {formattedDeliveryDateDate}, {formattedDeliveryDateYear} -  
             <FormattedMessage
                    id={'delivery.deliverytime'}
                    defaultMessage={' Receive before'}
                />{delivery_time.split('-')[1].replaceAll('h',':')}
            </div>
        </div>
    );
};

export default DeliveryDate;

DeliveryDate.propTypes = {
    classes: shape({
        root: string,
        heading: string,
        method: string,
        tracking: string,
        trackingRow: string
    }),
    data: shape({
        shippingMethod: string,
        shipments: arrayOf(
            shape({
                id: string,
                tracking: arrayOf(
                    shape({
                        number: string
                    })
                )
            })
        )
    })
};
