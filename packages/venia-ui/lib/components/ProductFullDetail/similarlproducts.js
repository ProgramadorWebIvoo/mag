import React from 'react';
import { mergeClasses } from '../../classify';
import defaultClasses from './productFullDetail.css';
import { Form } from 'informed';

import { FormattedMessage } from 'react-intl';

import Singlesimilarproduct from './singlesimilarproduct';

const Similarlproducts = props => {
    const { product } = props;
    const classes = mergeClasses(defaultClasses, props.classes);

    return (
        <div className={classes.relatedProduct}>
            {product && product.upsell_products != '' ? (
                <div className={classes.similarProduct}>
                    <h2 className={classes.descriptionTitle}>
                        <FormattedMessage
                            id={'productFullDetail.accesories'}
                            defaultMessage={'Accessories'}
                        />
                    </h2>

                    <div className={classes.flexcontainer}>
                        {product.upsell_products.map(itemsofproductsell => {
                            return (
                                <Form>
                                    <Singlesimilarproduct
                                        item={itemsofproductsell}
                                        product={product}
                                    />
                                </Form>
                            );
                        })}
                    </div>
                </div>
            ) : null}
        </div>
    );
};

export default Similarlproducts;
