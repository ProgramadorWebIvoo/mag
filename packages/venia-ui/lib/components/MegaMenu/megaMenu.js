import React, { useRef, useState, useEffect } from 'react';
import { useMegaMenu } from '@magento/peregrine/lib/talons/MegaMenu/useMegaMenu';
import { mergeClasses } from '../../classify';
import defaultClasses from './megaMenu.css';
import MegaMenuItem from './megaMenuItem';

/**
 * The MegaMenu component displays menu with categories on desktop devices
 */
const MegaMenu = props => {
    const { setIsOpen = () => {} } = props;
    const { megaMenuData, activeCategoryId } = useMegaMenu();
    const classes = mergeClasses(defaultClasses, props.classes);

    const mainNavRef = useRef(null);
    const [mainNavWidth, setMainNavWidth] = useState(0);

    const items = megaMenuData.children
        ? megaMenuData.children.map(category => {
              return (
                  <MegaMenuItem
                      category={category}
                      activeCategoryId={activeCategoryId}
                      mainNavWidth={mainNavWidth}
                      key={category.id}
                      setIsOpen={setIsOpen}
                  />
              );
          })
        : null;

    return (
        <nav ref={mainNavRef} role="navigation">
            {items}
        </nav>
    );
};

export default MegaMenu;
