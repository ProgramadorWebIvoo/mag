import React, { useMemo } from 'react';
import { arrayOf, string, shape } from 'prop-types';

import { Link } from '@magento/venia-drivers';
import { useCategoryTileWithIcon } from '@magento/peregrine/lib/talons/CategoryList/useCategoryTileWithIcon';

import { mergeClasses } from '../../classify';
import Image from '../Image';
import defaultClasses from './categoryTile.css';
import { useTheme } from '../App/theme';

const IMAGE_WIDTH = 80;

const CategoryTile = props => {
    const talonProps = useCategoryTileWithIcon({
        item: props.item
    });

    const { image, item } = talonProps;
    console.log('id123', talonProps);
    const classes = mergeClasses(defaultClasses, props.classes);
    const { isDark } = useTheme();

    const imagePreview = useMemo(() => {
        return image.url ? (
            <Image
                alt={item.name}
                classes={{ image: classes.image, root: classes.imageContainer }}
                resource={image.url}
                type={image.type}
                width={IMAGE_WIDTH}
            />
        ) : (
            <span className={classes.image_empty} />
        );
    }, [
        classes.image,
        classes.image_empty,
        classes.imageContainer,
        image.type,
        image.url,
        item.name
    ]);

    return (
        <Link className={isDark ? classes.root_dark : classes.root} to={item.url}>
            {imagePreview}
            <li className={classes.name}>{item.name}</li>
        </Link>
    );
};

CategoryTile.propTypes = {
    item: shape({
        image: string,
        name: string.isRequired,
        productImagePreview: shape({
            items: arrayOf(
                shape({
                    small_image: string
                })
            )
        }),
        url_key: string.isRequired
    }).isRequired,
    classes: shape({
        item: string,
        image: string,
        imageContainer: string,
        name: string
    })
};
export default CategoryTile;
