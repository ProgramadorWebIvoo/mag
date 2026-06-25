import React from 'react';
import CountdownTimer from '../Countdown/CountdownTimer';
import { Link } from '@magento/venia-drivers';
import { TrackGoogleAnalyticsEventCategory } from '@magento/venia-ui/lib/components/GoogleAnalytics/googleAnalytics';

const Saleswidget = props => {
    const { SalesData, salesCurrentDate } = props;
    const convertVEtoGMT = (veTimeString) => {
        return (new Date((veTimeString.replace("T"," "))));
    };
    function addHours(date, hours) {
        date.setTime(date.getTime() + hours * 60 * 60 * 1000);
      
        return date;
    }

    const setSalescategoryClick = () => {
        TrackGoogleAnalyticsEventCategory(
            "sales_category_view",
            "category_id",
            SalesData.id
        );
    }
    

    let currentDate = salesCurrentDate.datetime;
    let formatCurrentDate = convertVEtoGMT(currentDate);//GMT
    let formatCurrentDateMS = formatCurrentDate.getTime();
    let salesIcon = SalesData.icon;
    const salesName = SalesData.name;
    const salesEndDate = SalesData.sale_end_date;
    const salesStartDate = SalesData.sale_start_date;
    const salesTextColor = SalesData.text_color;
    const salesBGCSS = SalesData.category_background_css;
    if(salesIcon){
        salesIcon = salesIcon.replace("http://server1.heliosdemo.com:8443", "");
    }
    const containerStyles = {
        color: SalesData.text_color
    }
    const svgstyle = {
        fill : SalesData.text_color
    }
    const gredient = {
        background: 'linear-gradient(90deg,'+ salesBGCSS +')'
    }
    //const endDate = new Date(salesEndDate);//GMT
    const endDate = convertVEtoGMT(salesEndDate);//GMT
    let endDateMS = addHours(endDate, 4).getTime();
    //const startDate = new Date(salesStartDate);//GMT
    const startDate = convertVEtoGMT(salesStartDate);//GMT
    let startDateMS = startDate.getTime();
    //const dateTimeAfterThreeDays = endDateMS;
    console.log("SalesData : ", SalesData);



    return (
        <div className='sales-widget-content' style={gredient}>
            <Link className="sales-url" to={ SalesData.url_path + SalesData.url_suffix } onClick={setSalescategoryClick}>
                <img src={salesIcon} alt={salesName} className='sales-icon' />
                <div className='sales-widget-right'>
                    <div className='sales-label-wrap'>
                        <label className='sales-label' style={containerStyles} > {salesName} </label>
                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M11.7235 24.2762C11.2028 23.7555 11.2028 22.9113 11.7235 22.3906L17.4474 16.6667L11.7235 10.9429C11.2028 10.4222 11.2028 9.57797 11.7235 9.05727C12.2442 8.53657 13.0885 8.53657 13.6091 9.05727L20.2758 15.7239C20.7965 16.2446 20.7965 17.0889 20.2758 17.6096L13.6091 24.2762C13.0885 24.7969 12.2442 24.7969 11.7235 24.2762Z"  style={svgstyle}/>
                        </svg>
                    </div>
                    <CountdownTimer currentDate={formatCurrentDateMS} textColor={SalesData.text_color} startDate={startDateMS} targetDate={endDateMS} />
                </div>
            </Link>
        </div>
    );
};
export default Saleswidget;

