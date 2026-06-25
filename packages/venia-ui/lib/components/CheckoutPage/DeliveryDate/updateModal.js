/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable react/jsx-no-literals */
import React, { useEffect, useState, useRef } from 'react';
import { useIntl } from 'react-intl';
import { arrayOf, bool, func, number, object, shape, string } from 'prop-types';
import { mergeClasses } from '../../../classify';
import Dialog from '../../Dialog';
import FormError from '../../FormError';
import ErrorMessage from '../../ErrorMessage/errorMessage.js';
import defaultClasses from '../DeliveryDate/updateModal.css';
import Image from '../../Image';
import eveningInactive from "../static/evening_inactive.png";
import eveningActive from "../static/evening_active.png";
import { useTheme } from '../../App/theme';
import { FormattedMessage } from 'react-intl';

const UpdateModal = props => {
    const {
        classes: propClasses,
        formErrors,
        formInitialValues,
        handleCancel,
        handleSubmitDateTime,
        isLoading,
        isOpen,
        pageIsUpdating,
        deliveryTimeData,
        deliveryTimeDataError
    } = props;

    const { formatMessage } = useIntl();
    const [selectedDateSlot, setSelectedDateSlot] = useState();
    const [selectedTimeSlot, setSelectedTimeSlot] = useState({
        from: '',
        to: ''
    });
    useEffect(() => {
        if (deliveryTimeData.length) {
            const data = deliveryTimeData[0];
            console.log('data', data);
            setSelectedDateSlot(data.date);
            setSelectedTimeSlot({
                from: data.slots[0].from,
                to: data.slots[0].to
            });
        } else {
            setSelectedDateSlot();
            setSelectedTimeSlot({ from: '', to: '' });
        }
    }, [deliveryTimeData]);

    const dialogButtonsDisabled = pageIsUpdating;
    let dialogSubmitButtonDisabled = isLoading;
    const dialogFormProps = {
        initialValues: formInitialValues
    };

    const classes = mergeClasses(defaultClasses, propClasses);
    const { isDark } = useTheme();
    const radioGroupClasses = {
        message: classes.radioMessage,
        radioLabel: classes.radioLabel,
        root: classes.radioRoot
    };
    const showTimeSlots = deliveryTimeData.filter(
        x => x.date === selectedDateSlot
    );
    const timeSlotsDisplay =
        showTimeSlots.length > 0 &&
        showTimeSlots[0].slots.map(time => {
            const timeFromArray = time.from.split(':');
            const timeToArray = time.to.split(':');
            let last = null;
            if (timeToArray[0] >= 12) {
                last = timeToArray[0] + ' pm';
            } else {
                last = timeToArray[0] + +' am';
            }

            return (
                <ul className="time-display">
                    <li
                        className="time"
                        onClick={() =>
                            setSelectedTimeSlot({
                                from: time.from,
                                to: time.to
                            })
                        }
                        style={isDark ? {
                            color: selectedTimeSlot.from === time.from &&
                                selectedTimeSlot.to === time.to
                                ? '#00A86B'
                                : '#FFF',
                            backgroundColor:
                                selectedTimeSlot.from === time.from &&
                                    selectedTimeSlot.to === time.to
                                    ? 'rgb(0, 41, 23)'
                                    : '#393939'
                        } : {
                            color: selectedTimeSlot.from === time.from &&
                                selectedTimeSlot.to === time.to
                                ? '#00A86B'
                                : '#242B2D',
                            backgroundColor:
                                selectedTimeSlot.from === time.from &&
                                    selectedTimeSlot.to === time.to
                                    ? 'rgba(0, 168, 107, 0.06)'
                                    : '#F7F7F7'
                        }}
                    >
                        <div className="title"> <img alt="icon" className="iconTime"
                            src={selectedTimeSlot.from === time.from &&
                                selectedTimeSlot.to === time.to
                                ? eveningActive
                                : eveningInactive}
                        /> <span>
                            <FormattedMessage
                                id={'checkoutPage.receiveBefore'}
                                defaultMessage={'Receive before'}
                            /> {last}</span></div>{' '}
                        <div className='time-block'>{timeFromArray[0] + ':' + timeFromArray[1]} -{' '}
                            {timeToArray[0] + ':' + timeToArray[1]}</div>
                    </li>
                </ul>
            );
        });
    console.log('showTimeSlots', showTimeSlots);
    const weekday = [
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday'
    ];
    const dateDisplay =
        deliveryTimeData.length &&
        deliveryTimeData.map(date => {
            const newDate = new Date(date.date);
            const finalDate = newDate.getDate();
            const day = weekday[newDate.getDay()];
            return (
                <ul className="date-display">
                    <li

                        onClick={() => {
                            setSelectedDateSlot(date.date);
                            const defautSlot = deliveryTimeData.filter(
                                x => x.date === date.date
                            );
                            console.log('defautSlot', defautSlot);
                            setSelectedTimeSlot({
                                from: defautSlot[0].slots[0].from,
                                to: defautSlot[0].slots[0].to
                            });
                        }}
                    >
                        <div className="day"> {day.slice(0, 3)} </div>
                        <div className="update-date" style={isDark ? {
                            marginTop: 5,
                            borderRadius: 5,
                            color: selectedDateSlot === date.date
                                ? '#fff'
                                : '#fff',
                            fontSize: 14,
                            backgroundColor:
                                selectedDateSlot === date.date
                                    ? '#00a86b'
                                    : '#393939'
                        } : {
                            marginTop: 5,
                            borderRadius: 5,
                            color: selectedDateSlot === date.date
                                ? '#fff'
                                : '#000',
                            fontSize: 14,
                            backgroundColor:
                                selectedDateSlot === date.date
                                    ? '#00a86b'
                                    : 'transparent'
                        }}> {finalDate} </div>
                    </li>
                </ul>
            );
        });
    console.log('selectedDateSlot', selectedDateSlot);
    const errorRef = useRef(null);
    let deliveryDateErrorMessage = null;
    if (Object.values(deliveryTimeDataError)[0]) {
        deliveryDateErrorMessage = Object.values(deliveryTimeDataError)[0][0].message;
        dialogSubmitButtonDisabled = true;
    }
    return (
        <Dialog
            confirmText={'Update'}
            confirmTranslationId={'global.updateButton'}
            formProps={dialogFormProps}
            isOpen={isOpen}
            onCancel={handleCancel}
            onConfirm={() =>
                handleSubmitDateTime(
                    selectedDateSlot,
                    selectedTimeSlot.from,
                    selectedTimeSlot.to
                )
            }
            shouldDisableAllButtons={dialogButtonsDisabled}
            shouldDisableConfirmButton={dialogSubmitButtonDisabled}
            shouldUnmountOnHide={false}
            title={formatMessage({
                id: 'checkoutPage.editDeliveryDate',
                defaultMessage: 'Edit Delivery Date'
            })}
        >
            <ErrorMessage classes={classes} ref={errorRef}>
                {deliveryDateErrorMessage}
            </ErrorMessage>

            <FormError
                classes={{ root: classes.errorContainer }}
                errors={formErrors}
            />

            <div className="delivery-content">
                <div
                    className="date-content"
                    style={{ display: 'flex', alignItems: 'center' }}
                >
                    {dateDisplay ? dateDisplay : ""}
                </div>
                <div className="time-content">{timeSlotsDisplay}</div>
            </div>
        </Dialog>
    );
};

export default UpdateModal;

UpdateModal.propTypes = {
    formInitialValues: object,
    handleCancel: func,
    handleSubmit: func,
    isLoading: bool,
    isOpen: bool,
    pageIsUpdating: bool,
    classes: shape({
        error: string,
        radioMessage: string,
        radioLabel: string,
        radioRoot: string
    }),
    shippingMethods: arrayOf(
        shape({
            amount: shape({
                currency: string,
                value: number
            }),
            available: bool,
            carrier_code: string,
            carrier_title: string,
            method_code: string,
            method_title: string,
            serializedValue: string.isRequired
        })
    )
};
