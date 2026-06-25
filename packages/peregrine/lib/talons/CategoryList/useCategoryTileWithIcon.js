import { useMemo } from 'react';

const previewImageSize = 480;

/**
 * Returns props necessary to render a CategoryTile component.
 *
 * @returns {Object} props necessary to render a category tile
 * @returns {Object} .image - an object containing url, type and width for the category image
 * @returns {Object} .item - an object containing name and url for the category tile
 */
export const useCategoryTileWithIcon = props => {
    const { item } = props;

    const { icon } = item;

    const imageObj = useMemo(() => {
        //const previewProduct = data.categoryList[0].children;
        const previewProduct = icon;
        console.log('previewProducticon', icon);
        if (icon) {
            return {
                url: icon,
                type: 'image-category',
                width: previewImageSize
            };
        } else if (previewProduct) {
            return {
                url: previewProduct.small_image,
                type: 'image-product',
                width: previewImageSize
            };
        } else {
            return {
                url: '',
                type: 'image-category',
                width: previewImageSize
            };
        }
    }, [icon]);

    const itemObject = useMemo(
        () => ({
            name: item.name,
            url: `/${item.url_path}${item.url_suffix || ''}`
        }),
        [item]
    );

    return {
        image: imageObj,
        item: itemObject
    };
};
