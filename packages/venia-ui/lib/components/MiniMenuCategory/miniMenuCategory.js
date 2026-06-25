import React, { Fragment, useEffect } from 'react';
import { bool, shape, string } from 'prop-types';

import { useScrollLock, Price, useToasts } from '@magento/peregrine';
import { mergeClasses } from '@magento/venia-ui/lib/classify';
import MegaMenu from '../MegaMenu';
import Icon from '../Icon';
import defaultClasses from './miniMenuCategory.css';
import { useTheme } from '../App/theme';

/**
 * The MiniMenuCategory component shows a limited view of the Categories.
 *
 * @param {Boolean} props.isOpen - Whether or not the MiniCart should be displayed.
 * @param {Function} props.setIsOpen - Function to toggle mini cart
 */
const MiniMenuCategory = React.forwardRef((props, ref) => {
    const { isOpen, setIsOpen } = props;

    // Prevent the page from scrolling in the background
    // when the MiniCart is open.
    useScrollLock(isOpen);

    const classes = mergeClasses(defaultClasses, props.classes);
    const { isDark } = useTheme();

    const rootClass = (isOpen ? classes.root_open : classes.root);
    const contentsClass = (isOpen ? 
        (isDark ? classes.contents_open_dark : classes.contents_open) :
        (isDark ? classes.contents_dark : classes.contents));

    const contents = (
        <div className={classes.menuCategory}>
            <MegaMenu setIsOpen={setIsOpen} />
        </div>
    );

    return (
        <div className={rootClass}>
            <div ref={ref} className={contentsClass}>
                {contents}
            </div>
        </div>
    );
});

export default MiniMenuCategory;

MiniMenuCategory.propTypes = {
    classes: shape({
        root: string,
        root_open: string,
        contents: string,
        contents_open: string,
        header: string,
        body: string,
        footer: string,
        checkoutButton: string,
        editCartButton: string,
        menuCategory: string,
        emptyMessage: string
    }),
    isOpen: bool
};
