import React, { Fragment } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import styles from './deleteCustomerMessageModal.css';
import { AlertCircle, CheckCircle } from 'react-feather';
import Button from '../Button';
import { useHistory } from 'react-router-dom'

const WhatAppModel = ({ popupMsg, popupResult, setIsContinueClicked, onSignOut }) => {
    const history = useHistory();
    const cancelFunctionality = () => {
        //close popup
        if(popupResult){
            onSignOut();
            history.push('/');
        }
        setIsContinueClicked(false);
    };
    
    const ResultIcon = (popupResult) => {
        console.log("popupResult :",popupResult.popupResult);
        if (popupResult.popupResult == true) {
            return (
                <div className={styles.checkIcon}><CheckCircle height={40} width={40} color='green' /></div>
            );
        } else {
            return (
                <div className={styles.alertIcon}><AlertCircle height={40} width={40} /></div>
            );
        }
    }
    return (
        <>
            <div className={styles.darkBG} />
            <div className={styles.centered}>
                <div className={styles.modal}>
                    <div className={styles.modalContent}>
                        <div><ResultIcon popupResult={popupResult} /></div>
                        <div className={styles.popupMsg}>{popupMsg}</div>
                        <div className={styles.modalActions}>
                            <div className={styles.actionsContainer}>
                                <Button
                                    onClick={cancelFunctionality}
                                    priority="high"
                                >
                                    <FormattedMessage
                                        id={'productFullDetail.cancelAction'}
                                        defaultMessage={'Cancel'}
                                    />
                                </Button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
};


export default WhatAppModel;
