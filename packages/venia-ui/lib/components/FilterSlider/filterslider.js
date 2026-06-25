import React, { useEffect, useState } from 'react';
import defaultClasses from './filterslider.css';
import { mergeClasses } from '../../classify';
import { useLocation } from 'react-router-dom';
import qs from 'qs';
import { useTheme } from '../App/theme';

const FilterSlider = ({
    data = [],
    filterClick = () => { },
    attribute_code = ''
}) => {
    const classes = mergeClasses(defaultClasses);
    const { isDark } = useTheme();
    const { search } = useLocation();

    useEffect(() => {
        const strParse = qs.parse(search.substring(1));

        if (
            attribute_code &&
            strParse[attribute_code] &&
            typeof strParse[attribute_code] === 'object' &&
            strParse[attribute_code].filter
        ) {
            const data =
                typeof strParse[attribute_code].filter === 'string' &&
                strParse[attribute_code].filter.split(',')[1];

            setItem(data);
        }
    }, [search, attribute_code]);

    const [item, setItem] = useState('');
    const onClickFilterItem = (e, item = {}) => {
        e.preventDefault();
        setItem(item.value);
        filterClick(item);
    };

    return (
        <div className={classes.filter_container}>
            {data.length ? (
                <div className={classes.filter_buttons_list}>
                    {data.map((filter = {}) => (
                        <div key={filter.label}>
                            <button
                                onClick={e => onClickFilterItem(e, filter)}
                                className={classes.filter_button}
                                style={isDark ? {
                                    backgroundColor: item === filter.value ? 'rgba(0, 168, 107, 0.06)' : '#393939',
                                    color: item === filter.value ? '#00A86B' : '#fff',
                                    fontWeight: item === filter.value ? '700' : '400'
                                } : {
                                    backgroundColor: item === filter.value ? 'rgba(0, 168, 107, 0.06)' : '#f7f7f7',
                                    color: item === filter.value ? '#00A86B' : '#000',
                                    fontWeight: item === filter.value ? '700' : '400'
                                }}
                            >
                                {filter.label}
                            </button>
                        </div>
                    ))}
                </div>
            ) : null}
        </div>
    );
};

export default FilterSlider;
