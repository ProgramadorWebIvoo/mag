import { useEffect, useState } from 'react';

const useCountdown = (targetDate, currentDate, startDate) => {
    //const countDownDate = new Date(targetDate).getTime();
    const countDownDate = targetDate;
   // const currentDownDate = new Date(currentDate).getTime();

    const [countDown, setCountDown] = useState(
        countDownDate - new Date().getTime()
        //countDownDate - currentDate
    );
    const progressData = getSalesProgressData(startDate, targetDate, new Date().getTime());
    const progressPrc = progressData.progressValue * 100;

    useEffect(() => {
        const interval = setInterval(() => {
            setCountDown(countDownDate - new Date().getTime());
        }, 1000);

        return () => clearInterval(interval);
    }, [countDownDate]);
    return getReturnValues(countDown, progressPrc);
};
const convertToHMS = (seconds) => {
    var H = Math.floor(seconds / (60 * 60));

    seconds -= H * 60 * 60;
    var M = Math.floor(seconds / 60);

    seconds -= M * 60;
    seconds = Math.floor(seconds);

    return (
        (H < 10 ? '0' : '') +
        H +
        ' : ' +
        (M < 10 ? '0' : '') +
        M +
        ' : ' +
        (seconds < 10 ? '0' : '') +
        seconds
    );
};

const getSalesProgressData = (startTime, endTime, currentTime) => {
    // var startTime = new Date(startTime); //new Date(2020, 12, 31, 0, 0 , 0);
    // var endTime = new Date(endTime); // new Date(2021, 1, 1, 23, 59, 59);
    // var currentTime = new Date(currentTime);

    let totalSeconds = Math.round(
        //(endTime.getTime() - startTime.getTime()) / 1000,
        (endTime - startTime) / 1000,
    );
    let elapsSeconds = 0;

    if (currentTime < startTime) {
        elapsSeconds = 0;
    } else if (currentTime > endTime) {
        // Check is sale period is over
        elapsSeconds = totalSeconds;
    } else {
        // Sales period is going on
        elapsSeconds = Math.round(
            //(currentTime.getTime() - startTime.getTime()) / 1000,
            (currentTime - startTime) / 1000,
        );
    }

    // console.log("totalSeconds: " + totalSeconds + ", elapsSeconds: " + elapsSeconds);
    const progessValue = Math.round((elapsSeconds * 100) / totalSeconds) / 100;
    const remainingValue = convertToHMS(totalSeconds - elapsSeconds);
    return { progressValue: progessValue, remainingValue: remainingValue };
};



const getReturnValues = (countDown, progressPr) => {
    // calculate time left
    //onsole.log("progressPrct new : ", progressPr);
    const percentage = progressPr;
    const days = Math.floor(countDown / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
        (countDown % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
   // let finalhours = (days * 24) + hours + 4; //added UTC time diffrence plus 4
   let finalhours = (days * 24) + hours;
    const minutes = Math.floor((countDown % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor(((countDown) % (1000 * 60)) / 1000);


    return [days, finalhours, minutes, seconds, percentage];
};

export { useCountdown };