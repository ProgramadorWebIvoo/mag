import React, { useMemo } from 'react';
import { useIntl } from 'react-intl';
import { shape, string } from 'prop-types';

import { mergeClasses } from '../../classify';
import defaultClasses from './orderProgressBar.css';

const OrderProgressBar = props => {
    const { 
        status,
        status_code,
        shipping_method
    } = props;

    const { formatMessage } = useIntl();

    const classes = mergeClasses(defaultClasses, props.classes);

    let isPickup = shipping_method.includes('In-Store Pickup');
    let TOTAL_STEPS = (isPickup ? 3 : 4);

    // const statusStepMap = new Map([
    //     [
    //         formatMessage({
    //             id: 'orderProgressBar.pendingText',
    //             defaultMessage: 'Pending'
    //         }),
    //         1
    //     ],
    //     [
    //         formatMessage({
    //             id: 'orderProgressBar.readyToShipText',
    //             defaultMessage: 'Ready to ship'
    //         }),
    //         2
    //     ],
    //     [
    //         formatMessage({
    //             id: 'orderProgressBar.shippedText',
    //             defaultMessage: 'Shipped'
    //         }),
    //         3
    //     ],      
    //     [
    //         formatMessage({
    //             id: 'orderProgressBar.deliveredText',
    //             defaultMessage: 'Delivered'
    //         }),
    //         4
    //     ]
    // ]);
    // const currentStep = statusStepMap.get(status);


    let currentStep, currentStepClass; // derivedStatus

    switch (status_code.toLowerCase()) {
        case 'finished':
        case 'completed':
        case 'delivered':
            currentStep = 4; 
            currentStepClass = classes.step_completed;            
            break;

        case 'canceled':
        case 'cancelled':
        case 'rejected':
            // derivedStatus = formatMessage({id: 'orderRow.cancelledText', defaultMessage: 'Cancelled'});
            currentStep = 2
            currentStepClass = classes.step_cancelled;
            break;

        case 'processing':
        case 'preparing':
        case 'holded':
            // derivedStatus = formatMessage({id: 'orderRow.preparingText', defaultMessage: 'Preparing'});
            currentStep = 2;
            currentStepClass = classes.step_processing; // colorResource.Orange;
            
            break;
        case 'on_the_way':
        case 'ready_for_pickup':
        case 'ready_for_ship':        
        case 'shipped':
            // derivedStatus = formatMessage({id: 'orderRow.readyToShipText', defaultMessage: 'Ready to ship'});
            currentStep = 3;
            currentStepClass = classes.step_readytoship;            
            break;

        default: // i.e 'pending'
            // derivedStatus = formatMessage({id: 'orderRow.pendingText', defaultMessage: 'Pending'});
            currentStep = 1;
            currentStepClass = classes.step_pending; 
            break;
    }

  

    const stepElements = useMemo(() => {
        const elements = [];
        for (let step = 1; step <= TOTAL_STEPS; step++) {
            // const stepClass = step <= currentStep ? classes.step_completed : classes.step;
            const stepClass = step <= currentStep ? currentStepClass : classes.step;

            elements.push(<span key={step} className={stepClass} />);
        }

        return elements;
    }, [classes, currentStep]);

    return <div className={classes.root}>{stepElements}</div>;
};

export default OrderProgressBar;

OrderProgressBar.propTypes = {
    classes: shape({
        root: string,
        step: string,
        step_completed: string
    }),
    status: string.isRequired
};
