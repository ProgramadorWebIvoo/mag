/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { Fragment, Suspense, useState, useRef, useEffect } from 'react';
import { shape, string } from 'prop-types';
import { useIntl } from 'react-intl';
import { mergeClasses } from '../../classify';
import Icon from '../Icon';
import { Menu as MenuIcon } from 'react-feather';
import defaultClasses from './menuCategory.css';
import MiniMenuCategory from '../MiniMenuCategory';

function useOnClickOutside(ref, handler) {
    useEffect(
        () => {
            const listener = event => {
                // Do nothing if clicking ref's element or descendent elements
                if (!ref.current || ref.current.contains(event.target)) {
                    return;
                }
                handler(event);
            };
            document.addEventListener('mousedown', listener);
            document.addEventListener('touchstart', listener);
            return () => {
                document.removeEventListener('mousedown', listener);
                document.removeEventListener('touchstart', listener);
            };
        },
        // Add ref and handler to effect dependencies
        // It's worth noting that because passed in handler is a new ...
        // ... function on every render that will cause this effect ...
        // ... callback/cleanup to run every render. It's not a big deal ...
        // ... but to optimize you can wrap handler in useCallback before ...
        // ... passing it into this hook.
        [ref, handler]
    );
}

const MenuCategory = props => {
    const [isCategoryMenu, setCategoryMenu] = useState(false);
    const classes = mergeClasses(defaultClasses, props.classes);
    const { formatMessage } = useIntl();

    const triggerClassName = isCategoryMenu
        ? classes.triggerContainer_open
        : classes.triggerContainer;

    const ref = useRef();

    useOnClickOutside(ref, () => {
        setCategoryMenu(false);
    });

    useEffect(() => {
        const header = document.getElementById('header');
        if (!isCategoryMenu) {
            header.classList.remove('active');
        } else {
            header.classList.add('active');
        }
    }, [isCategoryMenu]);

    const menuCategory = (
        // Because this button behaves differently on desktop and mobile
        // we render two buttons that differ only in their click handler
        // and control which one displays via CSS.

        <Fragment>
            <div
                style={
                    isCategoryMenu
                        ? {
                              pointerEvents: 'none'
                          }
                        : {}
                }
                className={classes.humburgerIcon}
                onClick={() => {
                    setCategoryMenu(prev => !prev);
                }}
            >
                <span className={triggerClassName}>
                    <Icon
                        src={MenuIcon}
                        classes={{ icon: classes.triggerClassName }}
                    />
                </span>
                <p>Menú de Categorías</p>
            </div>

            <Suspense fallback={null}>
                <MiniMenuCategory
                    isOpen={isCategoryMenu}
                    setIsOpen={setCategoryMenu}
                    ref={ref}
                />
            </Suspense>
        </Fragment>
    );

    return menuCategory;
};

export default MenuCategory;

MenuCategory.propTypes = {
    classes: shape({
        counter: string,
        link: string,
        openIndicator: string,
        root: string,
        trigger: string,
        triggerContainer: string
    })
};
