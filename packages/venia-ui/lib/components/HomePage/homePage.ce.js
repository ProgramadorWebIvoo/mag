import React, {useEffect} from 'react';
import { shape, string, number, arrayOf } from 'prop-types';
import defaultClasses from './homePage.css';
import { mergeClasses } from '@magento/venia-ui/lib/classify';
import { useCmsPage } from '@magento/peregrine/lib/talons/Home/useHomePage';
import Slider from '../Slider/Slider'
import countdownCss from '../Countdown/Countdown.css';
import ReactGA from 'react-ga4';

ReactGA.initialize('G-LDMMQ236VG');

const HomePage = props => {
    const talonProps = useCmsPage();
    const {
        homePageSection,
        salesCurrentDate
    } = talonProps;
    
    const classes = mergeClasses(defaultClasses,countdownCss, props.classes);
    if(homePageSection){
        const HomePageSectionData = homePageSection;
        console.log("HomePageSectionData : ",HomePageSectionData);
    }

    useEffect(() => {
      // Send pageview with a custom path
      ReactGA.send({ hitType: "pageview", title: "Home" });
  }, [])


    return (
        <div className={classes.root}>
            <div className='home-page'>
                <div className='content'>
                </div>
               {salesCurrentDate ?  <Slider homePageSection={homePageSection} /> : "" }
            </div>
        </div>
    );
};

export default HomePage;

HomePage.propTypes = {
    classes: shape({
        root: string
    }),
    salesIcon: string
};
