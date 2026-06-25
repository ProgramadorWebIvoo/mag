import { useEffect } from 'react';
import ReactGA from 'react-ga4';

const googleAnalytics = () => {
  ReactGA.initialize('G-LDMMQ236VG');
  useEffect(() => {
    // Send pageview with a custom path
    ReactGA.send({ hitType: "page_view", page: "HomePage" });
  }, [])

};

const setPageView = (
  pagetitle
  ) => {
    // Send pageview with a custom path
    ReactGA.send({ hitType: "pageview", title: pagetitle });
//}, [])

};

//product detail page
const TrackGoogleAnalyticsEventProduct = (
  category,
  // event_name,
  label,
  value
) => {
  // console.log("GA event:", category, ":", event_name, ":", label);

  // Send UA Event
  ReactGA.event(category, {
    // category: category,
    // action: event_name,
    label: label,
    product_id: value
  });
};

const TrackGoogleAnalyticsEventCategory = (
  category,
  label,
  value
) => {

  // Send UA Event
  ReactGA.event(category, {
    label: label,
    category_id: value
  });



};

const TrackGoogleAnalyticsEventAddTocart = (
  category,
  label,
  value
) => {

  if (label == 'currency') {
    // Send UA Event
    ReactGA.event(category, {
      label: label,
      currency: value
    });
  }
  if (label == 'value') {
    // Send UA Event
    ReactGA.event(category, {
      label: label,
      value: value
    });
  }

};

export default googleAnalytics;
export { googleAnalytics, setPageView, TrackGoogleAnalyticsEventProduct, TrackGoogleAnalyticsEventCategory, TrackGoogleAnalyticsEventAddTocart };
