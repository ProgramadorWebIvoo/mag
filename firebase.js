import { initializeApp } from 'firebase/app';
import { getMessaging, getToken } from 'firebase/messaging';

// Replace this firebaseConfig object with the congurations for the project you created on your firebase console.
var firebaseConfig = {
    apiKey: 'AIzaSyDJLaZGw_hepaXX3Z4Jf1RPKUtoObR974o',
    authDomain: 'ivoo-ac17a.firebaseapp.com',
    databaseURL: 'https://ivoo-ac17a-default-rtdb.firebaseio.com',
    projectId: 'ivoo-ac17a',
    storageBucket: 'ivoo-ac17a.appspot.com',
    messagingSenderId: '393027277394',
    appId: '1:393027277394:web:20fe4159b2e0699897858b',
    measurementId: 'G-LDMMQ236VG'
};

initializeApp(firebaseConfig);

const messaging = getMessaging();

export const requestForToken = () => {
    return getToken(messaging, {
        vapidKey:
            'BLdddEG-a5XY0LsdAFjup5BhXRyaqk-I29mihseHVilTPJ_U9n6Usg4Xq_YAVcMdoc82WTFmy6FJKwRGVMauaQo'
    })
        .then(currentToken => {
            if (currentToken) {
                console.log('current token for client: ', currentToken);

                // Track the token -> client mapping, by sending to backend server
                // show on the UI that permission is secured
            } else {
                console.log(
                    'No registration token available. Request permission to generate one.'
                );
                // shows on the UI that permission is required
            }
        })
        .catch(err => {
            console.log('An error occurred while retrieving token. ', err);
            // catch error while creating client token
        });
};
