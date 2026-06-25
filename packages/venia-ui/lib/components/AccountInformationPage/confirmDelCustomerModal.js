import React, { Fragment } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import styles from './deleteCustomerMessageModal.css';
import Button from '../Button';

const ConfirmDelCustomerModal = ({ deleteAccount, setIsConfirmClicked }) => {
    const cancelFunctionality = () => {
        setIsConfirmClicked(false);
    };
    return (
        <>
            <div className={styles.darkBG} />
            <div className={styles.centered}>
                <div className={styles.modal}>
                    <div className={styles.modalContent}>
                        <div className={styles.popupMsg}><FormattedMessage
                                        id={'accountInformationPage.confirm'}
                                        defaultMessage={'Are you sure you want to delete account?'}
                                    /></div>
                        <div className={styles.modalActions}>
                        <div className={styles.actionsContainer}>
                                <Button
                                    onClick={deleteAccount}
                                    priority="high"
                                >
                                    <FormattedMessage
                                        id={'accountInformationPage.yesDelete'}
                                        defaultMessage={'Yes Delete'}
                                    />
                                </Button>
                            </div>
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


export default ConfirmDelCustomerModal;
