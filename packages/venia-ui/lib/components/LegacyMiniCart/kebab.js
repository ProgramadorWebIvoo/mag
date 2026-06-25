import React from 'react';
import { node, shape, string } from 'prop-types';
import { MoreVertical as MoreVerticalIcon } from 'react-feather';

import { mergeClasses } from '../../classify';
import Icon from '../Icon';

import defaultClasses from './kebab.css';
import { useKebab } from '@magento/peregrine/lib/talons/LegacyMiniCart/useKebab';
import { useTheme } from '../App/theme';

const Kebab = props => {
    const { handleKebabClick, isOpen, kebabRef } = useKebab();
    const { children } = props;
    const classes = mergeClasses(defaultClasses, props.classes);
    const { isDark } = useTheme();
    const toggleClass = isOpen ? (isDark ? classes.dropdown_active_dark : classes.dropdown_active) : (isDark ? classes.dropdown_dark : classes.dropdown);

    return (
        <div className={classes.root}>
            <button
                className={isDark ? classes.kebab_dark : classes.kebab}
                onClick={handleKebabClick}
                ref={kebabRef}
            >
                <Icon src={MoreVerticalIcon} />
            </button>
            <ul className={toggleClass}>{children}</ul>
        </div>
    );
};

Kebab.propTypes = {
    children: node,
    classes: shape({
        dropdown: string,
        dropdown_active: string,
        kebab: string,
        root: string
    })
};

export default Kebab;
