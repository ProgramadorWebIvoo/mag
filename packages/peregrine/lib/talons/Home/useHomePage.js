import { useEffect, useMemo } from 'react';
import { useQuery } from '@apollo/client';

import mergeOperations from '../../util/shallowMerge';
import { useAppContext } from '../../context/app';

import DEFAULT_OPERATIONS from './homePage.gql';

/**
 * Retrieves data necessary to render a CMS Page
 *
 * @param {object} props
 * @param {object} props.id - CMS Page ID
 * @param {object} props.queries - Collection of GraphQL queries
 * @param {object} props.queries.getCmsPage - Query for getting a CMS Page
 * @returns {{shouldShowLoadingIndicator: *, hasContent: *, cmsPage: *, error: *}}
 */
export const useCmsPage = (props = {}) => {
   const { id } = props;

    const operations = mergeOperations(DEFAULT_OPERATIONS, props.operations);
    const { GetHomeSalesWidgetQuery, GetHomeSectionQuery } = operations;

    const { loading, error, data } = useQuery(GetHomeSalesWidgetQuery, {
        // variables: {
        //     id: Number(id)
        // },
        fetchPolicy: 'cache-and-network',
        nextFetchPolicy: 'cache-first'
    });

    const { loading :  homeSection , error : homeSectionerror , data : homeSectionData } = useQuery(GetHomeSectionQuery,{
        fetchPolicy: 'cache-and-network',
        nextFetchPolicy: 'cache-first'
    });

    const [
        ,
        {
            actions: { setPageLoading }
        }
    ] = useAppContext();

    // To prevent loading indicator from getting stuck, unset on unmount.
    useEffect(() => {
        return () => {
            setPageLoading(false);
        };
    }, [setPageLoading]);

    // Ensure we mark the page as loading while we check the network for updates
    useEffect(() => {
        setPageLoading(loading);
    }, [loading, setPageLoading]);

    const shouldShowLoadingIndicator = loading && !data && !homeSectionData;
    console.log("homeSectionData : ", homeSectionData);
    const salesWidget = data ? data.homeSection : null;
    const homePageSection = homeSectionData ? homeSectionData.homeSections : null;
    const salesCurrentDate = data ? data.store_time : null;
    console.log("homePageSection : ", homePageSection);
   // const rootCategoryId = data ? data.storeConfig.root_category_id : null;

    // Only render <RichContent /> if the page isn't empty and doesn't contain
    // the default CMS Page text. We do this so there is at least a useable home
    // page by default, the category list component.
    const hasContent = useMemo(() => {
        return (
            salesWidget &&
            salesWidget.homeSection &&
            salesWidget.homeSection.length > 0 &&
            homePageSection &&
            homePageSection.homeSections &&
            homePageSection.homeSections.length > 0 &&
            !homePageSection.homeSections.includes('CMS homepage content goes here.') &&
            !salesWidget.homeSection.includes('CMS homepage content goes here.')
        );
    }, [salesWidget]);

    return {
        salesWidget,
        homePageSection,
        error,
        hasContent,
        salesCurrentDate,
        //rootCategoryId,
        shouldShowLoadingIndicator
    };
};
