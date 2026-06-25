import React, { Fragment, useMemo } from 'react';
import { useWishlistItems } from '@magento/peregrine/lib/talons/WishlistPage/useWishlistItems';

//import { useStyl_e } from '../../classify';
import { mergeClasses } from '../../classify';
import defaultClasses from './wishlistItems.module.css';
import WishlistItem from './wishlistItem';
// import AddToCartDialog from '../AddToCartDialog';

const WishlistItems = props => {
    const { items, wishlistId } = props;
    // console.log("ITEMS :",items)
    
    // const talonProps = useWishlistItems();
    // const {
    //     // activeAddToCartItem,
    //     // handleCloseAddToCartDialog,
    //     // handleOpenAddToCartDialog
    // } = talonProps;

  const classes = mergeClasses(defaultClasses, props.classes); // useStyl_e(defaultClasses, props.classes);
    const itemElements = useMemo(() => {
        return items.map(item => {
            return (
                <WishlistItem
                    key={item.id}
                    item={item}
                   // onOpenAddToCartDialog={handleOpenAddToCartDialog}
                    wishlistId={wishlistId}
                />
            );
        });
    }, [items, wishlistId]); //[handleOpenAddToCartDialog, items, wishlistId]); 

    return (
        <Fragment>
            <div className={classes.root}>{itemElements}</div>
            
            {/* <AddToCartDialog
                item={activeAddToCartItem}
                onClose={handleCloseAddToCartDialog}
            /> */}
        </Fragment>
    );
};

export default WishlistItems;
