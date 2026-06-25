import React, { Fragment, Suspense, useEffect } from 'react';
import { array, number, shape, string } from 'prop-types';
import { FormattedMessage } from 'react-intl';
import { useCategoryContent } from '@magento/peregrine/lib/talons/RootComponents/Category';
import InfiniteScroll from 'react-infinite-scroll-component';
import { mergeClasses } from '../../classify';
import Breadcrumbs from '../../components/Breadcrumbs';
import Button from '../../components/Button';
import Gallery from '../../components/Gallery';
import { StoreTitle } from '../../components/Head';
import Pagination from '../../components/Pagination';
import ProductSort from '../../components/ProductSort';
import RichContent from '../../components/RichContent';
import defaultClasses from './category.css';
import NoProductsFound from './NoProductsFound';
import { gql, useLazyQuery } from '@apollo/client';
import { FilterSlider } from '../../components/FilterSlider';
import { useHistory, useLocation } from 'react-router-dom';
import qs from 'qs';
import { useTheme } from '../../components/App/theme';
import LoadingIndicator from '../../components/LoadingIndicator/indicator';
import { TrackGoogleAnalyticsEventCategory, setPageView } from '@magento/venia-ui/lib/components/GoogleAnalytics/googleAnalytics';

const FilterModal = React.lazy(() => import('../../components/FilterModal'));

export const filterTag = gql`
    query($Id: String!) {
        categoryList(filters: { ids: { in: [$Id] } }) {
            level
            children_count
            primary_filter_attribute {
                attribute_code
                attribute_type
                attribute_options {
                    label
                    value
                }
            }

            children {
                id
                name
                icon
                level
                children_count
            }
        }
    }
`;

const CategoryContent = props => {
    const {
        categoryId,
        data,
        pageControl,
        sortProps,
        pageSize,
        fetchMoreData,
        hasMore,
        categoryTotalData,
        setCategoryData
    } = props;
    const [currentSort] = sortProps;

    const history = useHistory();
    const { pathname, search } = useLocation();

    const [filterTagFunc, { loading, data: dataFiterTag }] = useLazyQuery(
        filterTag,
        {
            fetchPolicy: 'no-cache'
        }
    );

    useEffect(() => {
        filterTagFunc({ variables: { Id: categoryId } });
    }, [filterTagFunc, categoryId]);

    //setPageView Title
    useEffect(() => { setPageView('CategoryDetail') }, []);

    TrackGoogleAnalyticsEventCategory(
        "category_view",
        "category_id",
        categoryId
        
    );

    const filterClick = item => {
        const attribute_code =
            dataFiterTag.categoryList[0].primary_filter_attribute[0]
                .attribute_code;

        const strParse = qs.parse(search.substring(1));
        const modifyUrl = {
            ...strParse,
            [attribute_code]: {
                filter: `${item.label},${item.value}`
            }
        };
        setCategoryData([]);
        history.push({
            pathname,
            search: qs.stringify(modifyUrl, { arrayFormat: 'repeat' })
        });
    };

    const talonProps = useCategoryContent({
        categoryId,
        data,
        pageSize,
        categoryTotalData
    });

    const {
        categoryName,
        categoryDescription,
        filters,
        handleLoadFilters,
        handleOpenFilters,
        items,
        totalPagesFromData
    } = talonProps;

    const classes = mergeClasses(defaultClasses, props.classes);
    const { isDark } = useTheme();

    const maybeFilterButtons = filters ? (
        <Button
            priority={'low'}
            classes={{ root_lowPriority: classes.filterButton }}
            onClick={handleOpenFilters}
            onFocus={handleLoadFilters}
            onMouseOver={handleLoadFilters}
            type="button"
        >
            <FormattedMessage
                id={'categoryContent.filter'}
                defaultMessage={'Filter'}
            />
            <svg
                width="24"
                height="18"
                viewBox="0 0 24 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M9 3C8.17157 3 7.5 3.67157 7.5 4.5C7.5 5.32843 8.17157 6 9 6C9.82843 6 10.5 5.32843 10.5 4.5C10.5 3.67157 9.82843 3 9 3ZM1.5 3H4.75606C5.37381 1.25221 7.04067 0 9 0C10.9593 0 12.6262 1.25221 13.2439 3H22.5C23.3284 3 24 3.67157 24 4.5C24 5.32843 23.3284 6 22.5 6H13.2439C12.6262 7.74779 10.9593 9 9 9C7.04067 9 5.37381 7.74779 4.75606 6H1.5C0.671573 6 0 5.32843 0 4.5C0 3.67157 0.671573 3 1.5 3ZM1.5 12C0.671573 12 0 12.6716 0 13.5C0 14.3284 0.671573 15 1.5 15H10.7561C11.3738 16.7478 13.0407 18 15 18C16.9593 18 18.6262 16.7478 19.2439 15H22.5C23.3284 15 24 14.3284 24 13.5C24 12.6716 23.3284 12 22.5 12H19.2439C18.6262 10.2522 16.9593 9 15 9C13.0407 9 11.3738 10.2522 10.7561 12H1.5ZM16.5 13.5C16.5 12.6716 15.8284 12 15 12C14.1716 12 13.5 12.6716 13.5 13.5C13.5 14.3284 14.1716 15 15 15C15.8284 15 16.5 14.3284 16.5 13.5Z"
                    fill={isDark ? '#fff' : '#707779'}
                />
            </svg>
        </Button>
    ) : null;

    const maybeSortButton =
        totalPagesFromData && filters ? (
            <ProductSort
                sortProps={sortProps}
                setCategoryData={setCategoryData}
            />
        ) : null;

    const maybeSortContainer =
        totalPagesFromData && filters ? (
            <div
                className={
                    isDark ? classes.sortContainer_dark : classes.sortContainer
                }
            >
                <FormattedMessage
                    id={'categoryContent.itemsSortedBy'}
                    defaultMessage={'Items sorted by '}
                />
                <span className={classes.sortText}>
                    <FormattedMessage
                        id={currentSort.sortId}
                        defaultMessage={currentSort.sortText}
                    />
                </span>
            </div>
        ) : null;

    // If you want to defer the loading of the FilterModal until user interaction
    // (hover, focus, click), simply add the talon's `loadFilters` prop as
    // part of the conditional here.
    const modal = filters ? (
        <FilterModal filters={filters} setCategoryData={setCategoryData} />
    ) : null;

    const categoryDescriptionElement = categoryDescription ? (
        <RichContent html={categoryDescription} />
    ) : null;

    console.log('totalPagesFromData', totalPagesFromData);

    const content = items.length ? (
        <Fragment>
            <section className={classes.gallery}>
                <Gallery items={items} />
            </section>

            {/* <div className={classes.pagination}>
                    <Pagination pageControl={pageControl} />
                </div> */}
        </Fragment>
    ) : (
        <NoProductsFound categoryId={categoryId} />
    );

    return (
        <>
            <InfiniteScroll
                dataLength={items.length}
                next={fetchMoreData}
                hasMore={hasMore}
                loader={<LoadingIndicator />}
                style={{ overflow: 'hidden' }}
            >
                <Breadcrumbs categoryId={categoryId} />
                <StoreTitle>{categoryName}</StoreTitle>

                <article className={classes.root}>
                    <h1 className={classes.title}>
                        <div
                            className={
                                isDark
                                    ? classes.categoryTitle_dark
                                    : classes.categoryTitle
                            }
                        >
                            {categoryName}
                        </div>
                    </h1>
                    {categoryDescriptionElement}
                    <div className={classes.headerButtons}>
                        {maybeFilterButtons}
                        {maybeSortButton}
                    </div>
                    {maybeSortContainer}
                    {dataFiterTag &&
                        dataFiterTag.categoryList[0].primary_filter_attribute[0]
                            .attribute_options && (
                            <FilterSlider
                                data={
                                    dataFiterTag.categoryList[0]
                                        .primary_filter_attribute[0]
                                        .attribute_options
                                }
                                attribute_code={
                                    dataFiterTag.categoryList[0]
                                        .primary_filter_attribute[0]
                                        .attribute_code
                                }
                                filterClick={filterClick}
                            />
                        )}

                    {/* Primary filter */}
                    {content}
                    <Suspense fallback={null}>{modal}</Suspense>
                </article>
            </InfiniteScroll>
        </>
    );
};

export default CategoryContent;

CategoryContent.propTypes = {
    classes: shape({
        filterContainer: string,
        sortContainer: string,
        gallery: string,
        headerButtons: string,
        filterButton: string,
        pagination: string,
        root: string,
        title: string
    }),
    // sortProps contains the following structure:
    // [{sortDirection: string, sortAttribute: string, sortText: string},
    // React.Dispatch<React.SetStateAction<{sortDirection: string, sortAttribute: string, sortText: string}]
    sortProps: array,
    pageSize: number
};
