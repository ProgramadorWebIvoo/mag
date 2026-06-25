import React from 'react';
import defaultClasses from './Slider.css';
import { shape, string } from 'prop-types';
import { mergeClasses } from '@magento/venia-ui/lib/classify';
import SlickSlider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { Link } from '@magento/venia-drivers';
import { FormattedMessage } from 'react-intl';
import Price from '@magento/venia-ui/lib/components/Price';
import WishlistGalleryButton from '../Wishlist/AddToListButton';
import { useTheme } from '../App/theme';
import { UNCONSTRAINED_SIZE_KEY } from '@magento/peregrine/lib/talons/Image/useImage';
import Image from '../Image';

const Slider = props => {
    const classes = mergeClasses(defaultClasses, props.classes);
    const { isDark } = useTheme();

    const { homePageSection } = props;

    const MoreLink = ({ count, total, url }) => {
        if (total > count.length) {
            return (
                <Link className="category-url" to={url}>
                    <FormattedMessage
                        id={'slider.showMore'}
                        defaultMessage="Show More"
                    />
                    <svg
                        width="11"
                        height="12"
                        viewBox="0 0 11 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M10.3663 5.11968C11.0672 5.49733 11.0672 6.50267 10.3663 6.88032L2.22437 11.2677C1.55813 11.6267 0.75 11.1442 0.75 10.3874L0.75 1.61263C0.75 0.855816 1.55813 0.373293 2.22437 0.732303L10.3663 5.11968Z"
                            fill="#00A86B"
                        />
                    </svg>
                </Link>
            );
        } else {
            return null;
        }
    };

    const CardList = ({ items, mode }) => {
        const modeClass = 'item-content slider_' + mode;
        const modeClassDiscount = 'special-discount_' + mode;

        let desktop = 3;
        let tab = 2;
        let mobile = 1;
        //mode = 1 : card
        //mode = 2 : list

        if (mode == 1) {
            desktop = 3;
            tab = 2;
            mobile = 1;
        } else if (mode == 2) {
            desktop = 4;
            tab = 3;
            mobile = 2;
        }

        var settings = {
            dots: true,
            infinite: false,
            speed: 500,
            slidesToShow: desktop,
            slidesToScroll: 4,
            initialSlide: 0,
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: desktop,
                        slidesToScroll: 3,
                        infinite: true,
                        dots: true
                    }
                },
                {
                    breakpoint: 600,
                    settings: {
                        slidesToShow: tab,
                        slidesToScroll: 2,
                        initialSlide: 2
                    }
                },
                {
                    breakpoint: 480,
                    settings: {
                        slidesToShow: mobile,
                        slidesToScroll: 1
                    }
                }
            ]
        };

        const ImgPath = ({ item, mode }) => {
            if (mode == 1) {
                return (
                    // <img
                    //     alt="no"
                    //     src={item.image.url.replace(
                    //         'http://server1.heliosdemo.com:8443',
                    //         ''
                    //     )}
                    // />
                    <Image
                        alt="no"
                        height={256}
                        resource={item.image.url.replace(
                                    'http://server1.heliosdemo.com:8443',
                                    ''
                                )}
                        width={384}
                    />
                );
            } else {
                return (
                    // <img
                    //     alt="no"
                    //     src={item.small_image.url.replace(
                    //         'http://server1.heliosdemo.com:8443',
                    //         ''
                    //     )}
                    // />
                    <Image
                        alt="no"
                        height={282}
                        resource={item.small_image.url.replace(
                                    'http://server1.heliosdemo.com:8443',
                                    ''
                                )}
                        width={282}
                    />
                );
            }
        };

        const ProductNameMaxChar = nameProp => {
            return nameProp.mode == 1 && nameProp.name.length > 23
                ? nameProp.name.substring(0, 20) + '...'
                : nameProp.name;
        };

        const WishlistButton = wbProps => {
            const wishlistButtonProps = {
                item: { sku: wbProps.sku, quantity: 1 }
            };

            return wbProps ? (
                <WishlistGalleryButton {...wishlistButtonProps} />
            ) : null;
        };

        return (
            <SlickSlider {...settings}>
                {items.map((item, id) => {
                    let discount = false;

                    if (
                        item.price_range.minimum_price.discount.percent_off !==
                            0 &&
                        mode == 1
                    ) {
                        discount = true;
                    }

                    return (
                        <div className={classes.wishlistContainer}>
                            <div className={modeClass} key={id}>
                                <Link
                                    className="product-url product-card"
                                    to={item.url_key + item.url_suffix}
                                >
                                    <div className="product-img-wrap">
                                        <div
                                            className={
                                                discount
                                                    ? modeClassDiscount
                                                    : ''
                                            }
                                        >
                                            <span>
                                                {discount
                                                    ? item.price_range
                                                          .minimum_price
                                                          .discount
                                                          .percent_off + '%'
                                                    : ''}
                                            </span>
                                        </div>
                                        <div>
                                            <ImgPath item={item} mode={mode} />
                                        </div>
                                    </div>
                                    <div className="product-content">
                                        <h3 className="items-name">
                                            <ProductNameMaxChar
                                                name={item.name}
                                                mode={mode}
                                            />
                                        </h3>
                                        <div className={isDark ? 'product_price_dark' : 'product_price' }>
                                            <Price
                                                currencyCode={
                                                    item.price_range
                                                        .minimum_price
                                                        .final_price.currency
                                                }
                                                value={
                                                    item.price_range
                                                        .minimum_price
                                                        .final_price.value
                                                }
                                            />
                                        </div>
                                    </div>
                                </Link>

                                {mode > 1 ? (
                                    <span className={classes.wishListButton}>
                                        <WishlistButton sku={item.sku} />
                                    </span>
                                ) : null}
                            </div>
                        </div>
                    );
                })}
            </SlickSlider>
        );
    };

    // console.log("homePageSection : ", homePageSection);

    return (
        <div className="home-content">
            {homePageSection
                ? homePageSection.map((content, index) => {
                      return (
                          <div className="category-content" key={index}>
                              <div className="category-titlebar">
                                  <h1 className="category-name">
                                      {content.category.name}
                                  </h1>
                                  <MoreLink
                                      count={content.category.products.items}
                                      total={
                                          content.category.products.total_count
                                      }
                                      url={
                                          content.category.url_path +
                                          content.category.url_suffix
                                      }
                                      id={content.category.id}
                                  />
                              </div>
                              <CardList
                                  items={content.category.products.items}
                                  mode={content.mode}
                              />
                          </div>
                      );
                  })
                : ''}
        </div>
    );
};
export default Slider;

Slider.propTypes = {
    classes: shape({
        root: string,
        product_price: string,
        product_price_dark: string
    })
};
