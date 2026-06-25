import React, { Suspense } from 'react';
//import MegaMenu from '../MegaMenu';
import { Route } from '@magento/venia-drivers';
import { mergeClasses } from '../../classify';
import defaultClasses from './searchpagescreen.css';
import { useHeader } from '@magento/peregrine/lib/talons/Header/useHeader';
import SearchBar from '../SearchBar';
import { shape, string } from 'prop-types';
import CategoryList from '../productfetch';

//packages\venia-ui\lib\components\productfetch\proList.js
const Searchpagescreen = () => {
    const classes = mergeClasses(defaultClasses);
    const searchfield = true;
    console.log('searchfield', searchfield);
    const { searchRef } = useHeader();

    const searchBarFallback = (
        <div className={classes.searchFallback} ref={searchRef}>
            <div className={classes.input}>
                <div className={classes.loader} />
            </div>
        </div>
    );
    const searchBar = searchfield ? (
        <Suspense fallback={searchBarFallback}>
            <Route>
                <SearchBar isOpen={searchfield} ref={searchRef} />
            </Route>
        </Suspense>
    ) : null;

    return (
        <div className={classes.main}>
            <div className={classes.search}>{searchBar}</div>
            <div className={classes.MegaMenuSearch}>
                <ul className={classes.MegaMenulist}>
                    {' '}
                    <CategoryList id={'2'} />
                </ul>
            </div>
        </div>
    );
};

Searchpagescreen.propTypes = {
    classes: shape({
        closed: string,
        logo: string,
        open: string,
        primaryActions: string,
        secondaryActions: string,
        toolbar: string,
        switchers: string,
        switchersContainer: string
    })
};
export default Searchpagescreen;
