import React from 'react';
import { useCountdown } from './useCountdown';
import DateTimeDisplay from './DateTimeDisplay.js';

import ProgressBar from "../HomePage/progress-bar.component";

const ExpiredNotice = () => {
    return (
        <div className="expired-notice">
            <span>Expired!!!</span>
            <p>Please select a future date and time.</p>
        </div>
    );
};

const ShowCounter = ({ days, hours, minutes, seconds, percentage , textColor }) => {
    const testData = [
        { bgcolor: textColor, completed: percentage }
    ];

    const containerStyles = {
        color: textColor
    }

    return (
        <div className="show-counter" style={containerStyles}>
            <div className='countdown-section'>
                {/* commented the days */}
                {/* <DateTimeDisplay value={days} type={'Days'} isDanger={days <= 3} />
                 <p>:</p> */}
                <DateTimeDisplay value={hours} type={'Hours'} isDanger={false} />
                <p>:</p>
                <DateTimeDisplay value={minutes} type={'Mins'} isDanger={false} />
                <p>:</p>
                <DateTimeDisplay value={seconds} type={'Seconds'} isDanger={false} />
            </div>
            <div className='progress-bar'> {testData.map((item, idx) => (
                <ProgressBar key={idx} bgcolor={item.bgcolor} completed={item.completed} />
            ))}</div>
        </div>
    );
};


const CountdownTimer = ({ targetDate, currentDate, startDate , textColor }) => {

    const [days, hours, minutes, seconds, percentage] = useCountdown(targetDate, currentDate, startDate);
    if (days + hours + minutes + seconds <= 0) {
        return <ExpiredNotice />;
    } else {
        return (
            <ShowCounter
                days={days}
                hours={hours}
                minutes={minutes}
                seconds={seconds}
                percentage={percentage}
                textColor={textColor}
            />
        );
    }

};
export default CountdownTimer;