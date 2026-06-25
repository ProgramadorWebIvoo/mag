import React, { Fragment } from 'react';
import styles from './whatAppModel.css';


const WhatAppModel = ({ setIsOpen, item, WhatsAppPopUp,setIsWhatsAppPopup, handleAddToCart, setIsContinueClicked, contactNumber}) => {
    
    return (
        <>
          <div className={styles.darkBG} onClick={() => setIsOpen(false)} />
          <div className={styles.centered}>
            <div className={styles.modal}>
              {/* <div className={styles.modalHeader}>
                <h5 className={styles.heading}>Dialog</h5>
              </div> */}
              {/* <button className={styles.closeBtn} onClick={() => setIsOpen(false)}> */}
                {/* <RiCloseLine style={{ marginBottom: "-3px" }} /> */}
              {/* </button> */}
              <div className={styles.modalContent}>
                {item.default_popmsg}
              </div>
              <div className={styles.modalActions}>
                <div className={styles.actionsContainer}>
                <WhatsAppPopUp
                      setIsWhatsAppPopup = {setIsWhatsAppPopup}
                      handleAddToCart = {handleAddToCart}
                      setIsContinueClicked = {setIsContinueClicked}
                      contactNumber = {contactNumber}
                      whatsAppDefaultMsg = {item.wa_popmsg}
                  />
                  {/* <button className={styles.deleteBtn} onClick={() => setIsOpen(false)}>
                    Delete
                  </button>
                  <button
                    className={styles.cancelBtn}
                    onClick={() => setIsOpen(false)}
                  >
                    Cancel
                  </button> */}
                </div>
              </div>
            </div>
          </div>
        </>
    )};


export default WhatAppModel;
